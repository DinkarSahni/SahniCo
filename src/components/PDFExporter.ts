// PDF Export Utility for Calculators and Reports
// This utility helps export calculator results and reports as PDF

export interface PDFExportData {
  title: string;
  date: string;
  sections: Array<{
    heading: string;
    content: Array<{
      label: string;
      value: string | number;
    }>;
  }>;
  footer?: string;
}

export class PDFExporter {
  /**
   * Export data as PDF
   * Note: In production, you would use a library like jsPDF or pdfmake
   * For now, this creates a printable HTML version
   */
  static exportToPDF(data: PDFExportData): void {
    const printWindow = window.open('', '_blank');
    
    if (!printWindow) {
      alert('Please allow popups to download PDF');
      return;
    }

    const html = this.generatePrintHTML(data);
    printWindow.document.write(html);
    printWindow.document.close();
    
    // Wait for content to load then trigger print
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 500);
  }

  /**
   * Generate HTML for printing/PDF
   */
  private static generatePrintHTML(data: PDFExportData): string {
    const sectionsHTML = data.sections.map(section => `
      <div class="section">
        <h2>${section.heading}</h2>
        <table>
          ${section.content.map(item => `
            <tr>
              <td class="label">${item.label}</td>
              <td class="value">${typeof item.value === 'number' ? this.formatNumber(item.value) : item.value}</td>
            </tr>
          `).join('')}
        </table>
      </div>
    `).join('');

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>${data.title}</title>
        <style>
          @media print {
            @page {
              margin: 2cm;
              size: A4;
            }
            body {
              margin: 0;
              padding: 0;
            }
          }
          
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
            background: white;
          }
          
          .header {
            text-align: center;
            border-bottom: 3px solid #628ca2;
            padding-bottom: 20px;
            margin-bottom: 40px;
          }
          
          .header h1 {
            margin: 0 0 10px 0;
            color: #628ca2;
            font-size: 32px;
            font-weight: 300;
            letter-spacing: 2px;
          }
          
          .header .company {
            font-size: 18px;
            color: #666;
            margin-bottom: 10px;
            letter-spacing: 1px;
          }
          
          .header .date {
            color: #999;
            font-size: 14px;
          }
          
          .section {
            margin-bottom: 40px;
            page-break-inside: avoid;
          }
          
          .section h2 {
            color: #628ca2;
            font-size: 20px;
            font-weight: 400;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 1px solid #e0e0e0;
          }
          
          table {
            width: 100%;
            border-collapse: collapse;
          }
          
          tr {
            border-bottom: 1px solid #f0f0f0;
          }
          
          tr:last-child {
            border-bottom: 2px solid #628ca2;
          }
          
          td {
            padding: 12px 8px;
          }
          
          .label {
            color: #666;
            font-weight: 400;
          }
          
          .value {
            text-align: right;
            color: #000;
            font-weight: 500;
          }
          
          .footer {
            margin-top: 60px;
            padding-top: 20px;
            border-top: 1px solid #e0e0e0;
            text-align: center;
            color: #999;
            font-size: 12px;
          }
          
          .footer p {
            margin: 5px 0;
          }
          
          .disclaimer {
            margin-top: 40px;
            padding: 15px;
            background: #f5f5f5;
            border-left: 4px solid #628ca2;
            font-size: 12px;
            color: #666;
            page-break-inside: avoid;
          }
          
          @media print {
            .no-print {
              display: none;
            }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company">SAHNI & CO.</div>
          <h1>${data.title}</h1>
          <div class="date">Generated on ${data.date}</div>
        </div>
        
        ${sectionsHTML}
        
        <div class="disclaimer">
          <strong>Disclaimer:</strong> This is an indicative calculation based on the information provided. 
          Actual tax liability or financial outcome may vary. Please consult with our experts for 
          personalized advice and accurate calculations tailored to your specific situation.
        </div>
        
        <div class="footer">
          <p><strong>Sahni & Co.</strong> - Professional Chartered Accountancy Services</p>
          <p>Email: dinkarsahni@gmail.com | Website: www.sahnico.com</p>
          <p>This document is generated electronically and does not require a signature.</p>
          ${data.footer ? `<p>${data.footer}</p>` : ''}
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Format numbers for display
   */
  private static formatNumber(num: number): string {
    return '₹' + num.toLocaleString('en-IN');
  }

  /**
   * Export calculator results
   */
  static exportCalculatorResult(
    calculatorName: string,
    inputs: Record<string, any>,
    results: Record<string, any>
  ): void {
    const data: PDFExportData = {
      title: `${calculatorName} - Results`,
      date: new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      sections: [
        {
          heading: 'Input Parameters',
          content: Object.entries(inputs).map(([key, value]) => ({
            label: this.formatLabel(key),
            value: typeof value === 'number' ? value : String(value)
          }))
        },
        {
          heading: 'Calculation Results',
          content: Object.entries(results).map(([key, value]) => ({
            label: this.formatLabel(key),
            value: typeof value === 'number' ? value : String(value)
          }))
        }
      ]
    };

    this.exportToPDF(data);
  }

  /**
   * Format camelCase or snake_case to readable label
   */
  private static formatLabel(str: string): string {
    return str
      .replace(/([A-Z])/g, ' $1')
      .replace(/_/g, ' ')
      .replace(/^./, s => s.toUpperCase())
      .trim();
  }

  /**
   * Export financial report
   */
  static exportFinancialReport(
    reportTitle: string,
    data: Record<string, Record<string, any>>
  ): void {
    const pdfData: PDFExportData = {
      title: reportTitle,
      date: new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      sections: Object.entries(data).map(([sectionName, sectionData]) => ({
        heading: sectionName,
        content: Object.entries(sectionData).map(([key, value]) => ({
          label: this.formatLabel(key),
          value: typeof value === 'number' ? value : String(value)
        }))
      }))
    };

    this.exportToPDF(pdfData);
  }

  /**
   * Download data as JSON (for backup/sharing)
   */
  static downloadAsJSON(filename: string, data: any): void {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /**
   * Download data as CSV
   */
  static downloadAsCSV(filename: string, data: Array<Record<string, any>>): void {
    if (data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csv = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = row[header];
          return typeof value === 'string' && value.includes(',') 
            ? `"${value}"` 
            : value;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}_${Date.now()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

// Usage Examples:
/*
// 1. Export calculator results
PDFExporter.exportCalculatorResult(
  'Income Tax Calculator',
  {
    annualIncome: 1200000,
    deductions: 150000,
    taxRegime: 'Old Regime'
  },
  {
    taxableIncome: 1050000,
    totalTax: 135200,
    effectiveTaxRate: 11.27,
    postTaxIncome: 1064800
  }
);

// 2. Export financial report
PDFExporter.exportFinancialReport(
  'Annual Financial Summary',
  {
    'Income Details': {
      'Gross Salary': 1200000,
      'Other Income': 50000,
      'Total Income': 1250000
    },
    'Tax Summary': {
      'Tax Payable': 135200,
      'TDS Deducted': 120000,
      'Balance Tax': 15200
    }
  }
);

// 3. Download as JSON
PDFExporter.downloadAsJSON('tax_data', { income: 1200000, tax: 135200 });

// 4. Download as CSV
PDFExporter.downloadAsCSV('monthly_data', [
  { month: 'Jan', income: 100000, expense: 60000 },
  { month: 'Feb', income: 110000, expense: 65000 }
]);
*/
