import jsPDF from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';

export const generateInstitutionalPDFFromHTML = async (elementId, filename) => {
    try {
        const element = document.getElementById(elementId);
        if (!element) {
            console.error('Element not found for PDF generation');
            return;
        }

        // Capture the HTML element as canvas
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            logging: false,
            backgroundColor: '#ffffff',
            onclone: (clonedDocument) => {
                const clonedElement = clonedDocument.getElementById(elementId);
                if (clonedElement) {
                    clonedElement.style.padding = '0';
                    clonedElement.style.margin = '0';
                }
            }
        });

        // PDF margins in mm
        const marginTop = 15;
        const marginLeft = 15;
        const marginRight = 15;
        const marginBottom = 15;

        // Calculate PDF dimensions with margins
        const pageWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const contentWidth = pageWidth - marginLeft - marginRight; // Available width
        
        // Calculate image height maintaining aspect ratio
        const imgHeight = (canvas.height * contentWidth) / canvas.width;
        
        const doc = new jsPDF('p', 'mm', 'a4');
        
        let heightLeft = imgHeight;
        let position = marginTop;

        // Add image to PDF with margins, spanning multiple pages if needed
        const imgData = canvas.toDataURL('image/png');
        
        while (heightLeft > 0) {
            const remainingHeight = pageHeight - marginTop - marginBottom;
            
            if (position > marginTop && heightLeft > 0) {
                // Need a new page, but not on the first iteration
                doc.addPage();
                position = marginTop;
            }
            
            const imageHeight = Math.min(heightLeft, remainingHeight);
            
            // Add image with left and top margins
            doc.addImage(imgData, 'PNG', marginLeft, position, contentWidth, imageHeight);
            
            position += imageHeight;
            heightLeft -= imageHeight;
            
            if (heightLeft > 0) {
                doc.addPage();
                position = marginTop;
            }
        }

        // Save PDF
        doc.save(filename);
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Error generating PDF. Please try again.');
    }
};

export const generatePDF = (paperData) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text(paperData.title, pageWidth / 2, 20, { align: 'center' });

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`Subject: ${paperData.subject?.name || 'N/A'}`, pageWidth / 2, 30, { align: 'center' });
    doc.text(`Total Marks: ${paperData.totalMarks}`, pageWidth / 2, 37, { align: 'center' });
    doc.text(`Date: ${new Date(paperData.generatedAt).toLocaleDateString()}`, pageWidth / 2, 44, { align: 'center' });

    doc.line(10, 48, pageWidth - 10, 48);

    let yPosition = 55;

    // Organize questions by section
    const sections = {};
    paperData.sections?.forEach(section => {
        sections[section.questionType] = {
            ...section,
            questions: section.questions || []
        };
    });

    // Render each section
    Object.values(sections).forEach((section, sectionIndex) => {
        // Section header
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');

        if (yPosition > 250) {
            doc.addPage();
            yPosition = 20;
        }

        doc.text(`Section ${sectionIndex + 1}: ${section.name} (${section.marks} marks)`, 14, yPosition);
        yPosition += 10;

        // Questions in this section
        section.questions.forEach((question, qIndex) => {
            doc.setFontSize(11);
            doc.setFont('helvetica', 'normal');

            if (yPosition > 260) {
                doc.addPage();
                yPosition = 20;
            }

            // Question number and text
            const questionText = `Q${qIndex + 1}. ${question.questionText}`;
            const splitQuestion = doc.splitTextToSize(questionText, pageWidth - 30);
            doc.text(splitQuestion, 14, yPosition);
            yPosition += splitQuestion.length * 6 + 2;

            // Add marks
            doc.setFontSize(9);
            doc.setFont('helvetica', 'italic');
            doc.text(`[${question.marks} mark${question.marks > 1 ? 's' : ''}]`, pageWidth - 25, yPosition - splitQuestion.length * 6, { align: 'right' });

            // Options for MCQ
            if (question.questionType === 'MCQ' && question.options) {
                doc.setFontSize(10);
                doc.setFont('helvetica', 'normal');
                question.options.forEach((option, optIndex) => {
                    const optionLabel = String.fromCharCode(65 + optIndex); // A, B, C, D
                    const optionText = `   ${optionLabel}) ${option}`;
                    const splitOption = doc.splitTextToSize(optionText, pageWidth - 30);
                    doc.text(splitOption, 14, yPosition);
                    yPosition += splitOption.length * 5;
                });
            }

            yPosition += 8; // Space between questions
        });

        yPosition += 5; // Space between sections
    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'italic');
        doc.text(`Page ${i} of ${pageCount}`, pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });
    }

    // Save PDF
    const filename = `${paperData.title.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`;
    doc.save(filename);
};

export const generateInstitutionalPDF = (paperData, institutionalDetails) => {
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    let yPosition = margin;

    // Header: Institute Name and Reg No
    doc.setFontSize(12);
    doc.setFont('times', 'bold');
    doc.text(institutionalDetails.instituteName, margin, yPosition);
    yPosition += 5;

    doc.setFontSize(10);
    doc.setFont('times', 'normal');
    doc.text(`(${institutionalDetails.collegeCode})`, margin, yPosition);
    
    // Reg No on right
    doc.setFontSize(9);
    doc.text('Reg.No.', pageWidth - margin - 50, yPosition - 5);
    doc.line(pageWidth - margin - 30, yPosition - 6, pageWidth - margin - 10, yPosition - 6);
    
    yPosition += 8;

    // Title Section
    doc.setFontSize(11);
    doc.setFont('times', 'bold');
    doc.text('Title: Question Paper', margin, yPosition);
    yPosition += 6;
    doc.setFontSize(9);
    doc.setFont('times', 'normal');
    doc.text('FF No. 868 - Issue 01 : Rev No. 00 : Dt. 01/08/22', margin, yPosition);
    yPosition += 8;

    // Horizontal lines for header section
    doc.line(margin, yPosition - 3, pageWidth - margin, yPosition - 3);
    doc.line(margin, yPosition - 1, pageWidth - margin, yPosition - 1);

    // Exam Details
    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont('times', 'normal');
    
    const leftCol = margin;
    const middleCol = pageWidth / 3 + 5;
    const rightCol = (2 * pageWidth) / 3 + 5;
    
    doc.text(`Examination: ${institutionalDetails.examType}`, leftCol, yPosition);
    doc.text(`Year: ${institutionalDetails.year}`, middleCol, yPosition);
    doc.text(`Total Pages: ${institutionalDetails.maxPages}`, rightCol, yPosition);
    yPosition += 6;

    doc.text(`Subject: ${paperData.subject?.name}`, leftCol, yPosition);
    doc.text(`Subject Code: ${paperData.subject?.code || 'N/A'}`, middleCol, yPosition);
    doc.text(`Max. Marks: ${paperData.totalMarks}`, rightCol, yPosition);
    yPosition += 6;

    doc.text(`Branch: ${institutionalDetails.branch}`, leftCol, yPosition);
    doc.text(`Day & Date: ${institutionalDetails.day}, ${institutionalDetails.date}`, middleCol, yPosition);
    doc.text(`Time: ${institutionalDetails.time}`, rightCol, yPosition);
    yPosition += 10;

    // Instructions Section
    doc.line(margin, yPosition - 2, pageWidth - margin, yPosition - 2);
    doc.setFontSize(10);
    doc.setFont('times', 'bold');
    doc.text('Instructions to Candidate', margin, yPosition);
    doc.line(margin, yPosition + 2, pageWidth - margin, yPosition + 2);
    yPosition += 8;

    doc.setFontSize(9);
    doc.setFont('times', 'normal');
    doc.text('1. All questions are compulsory.', margin + 2, yPosition);
    yPosition += 4;
    doc.text('2. Neat diagrams must be drawn wherever necessary.', margin + 2, yPosition);
    yPosition += 4;
    doc.text('3. Figures to the right indicate full marks.', margin + 2, yPosition);
    yPosition += 8;

    // Questions Table
    const tableData = [];
    const headers = ['Q. N.', 'CO No', 'Question', 'Max marks'];
    
    const questionDetails = []; // Store question details with diagrams
    
    paperData.sections?.forEach((section, sectionIndex) => {
        section.questions?.forEach((question, qIndex) => {
            const questionNum = `Q.${sectionIndex + 1} ${String.fromCharCode(65 + qIndex)})`;
            const coNumber = question.chapter?.chapterNumber || '-';
            let questionText = question.questionText;
            
            // Add options for MCQ
            if (question.questionType === 'MCQ' && question.options) {
                questionText += '\n' + question.options.map((opt, i) => 
                    `${String.fromCharCode(65 + i)}) ${opt}`
                ).join('\n');
            }

            tableData.push([
                questionNum,
                coNumber,
                questionText,
                question.marks
            ]);
            
            // Store question with diagram info for later rendering
            questionDetails.push({
                questionNum,
                diagram: question.diagram,
                marks: question.marks
            });
        });
    });

    // Auto table for questions
    doc.autoTable({
        head: [headers],
        body: tableData,
        startY: yPosition,
        margin: margin,
        theme: 'grid',
        headStyles: {
            fillColor: [240, 240, 240],
            textColor: [0, 0, 0],
            fontSize: 9,
            font: 'times',
            fontStyle: 'bold',
            halign: 'center',
            valign: 'middle',
            lineColor: [0, 0, 0],
            lineWidth: 0.5
        },
        bodyStyles: {
            textColor: [0, 0, 0],
            fontSize: 8,
            font: 'times',
            lineColor: [200, 200, 200],
            lineWidth: 0.3
        },
        columnStyles: {
            0: { halign: 'center', cellWidth: 12 },
            1: { halign: 'center', cellWidth: 12 },
            2: { halign: 'left', cellWidth: 140 },
            3: { halign: 'center', cellWidth: 20 }
        },
        didDrawPage: (data) => {
            // Footer
            const pageSize = doc.internal.pageSize;
            const pageHeight = pageSize.getHeight();
            const pageWidth = pageSize.getWidth();
            const pageCount = doc.internal.pages.length - 1;
            const currentPage = data.pageNumber;

            doc.setFontSize(8);
            doc.setFont('times', 'italic');
            doc.text(
                `Page ${currentPage} of ${pageCount}`,
                pageWidth / 2,
                pageHeight - 10,
                { align: 'center' }
            );
        }
    });

    // Add diagrams after table if they exist
    const diagramsWithData = questionDetails.filter(q => q.diagram);
    if (diagramsWithData.length > 0) {
        let diagramYPosition = doc.lastAutoTable.finalY + 15;
        
        diagramsWithData.forEach((qDetail, index) => {
            // Check if we need a new page
            if (diagramYPosition > pageHeight - 40) {
                doc.addPage();
                diagramYPosition = margin;
            }

            // Question number label
            doc.setFontSize(9);
            doc.setFont('times', 'bold');
            doc.text(`${qDetail.questionNum} - Diagram:`, margin, diagramYPosition);
            diagramYPosition += 8;

            // Try to add the image
            try {
                // Images are typically stored as base64 or file paths
                // If it's a file path like /uploads/filename, we need to convert it to base64
                // For now, we'll add a note that diagram should be included
                doc.setFontSize(8);
                doc.setFont('times', 'italic');
                doc.text('[Diagram/Chart - See scanned document]', margin + 5, diagramYPosition);
                diagramYPosition += 6;
            } catch (e) {
                // If image fails to load, just note it
                doc.setFontSize(8);
                doc.setFont('times', 'italic');
                doc.text('[Diagram included with question]', margin + 5, diagramYPosition);
                diagramYPosition += 6;
            }

            diagramYPosition += 5;
        });
    }

    // Save PDF
    const filename = `${institutionalDetails.instituteName.replace(/\s+/g, '_')}_${paperData.subject?.name?.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`;
    doc.save(filename);
};
