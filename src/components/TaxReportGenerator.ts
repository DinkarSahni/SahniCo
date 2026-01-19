// Professional Tax Report Generator using jsPDF
import jsPDF from 'jspdf';

interface TaxCalculation {
  regime: 'old' | 'new';
  grossIncome: number;
  taxableIncome: number;
  totalTax: number;
  surcharge: number;
  cess: number;
  totalTaxPayable: number;
  netIncome: number;
  breakdown: Array<{
    slab: string;
    rate: string;
    taxableAmount: number;
    tax: number;
  }>;
}

interface TaxReportData {
  pan: string;
  name: string;
  assessmentYear: string;
  category: string;
  residentialStatus: string;
  age: string;
  regime: 'old' | 'new';
  
  // Income Details
  salaryIncome: number;
  housePropertyIncome: number;
  capitalGainsIncome: number;
  businessIncome: number;
  otherIncome: number;
  
  // Deductions (Old Regime)
  section80C: number;
  section80D: number;
  section80E: number;
  section80G: number;
  section80EE: number;
  section80CCD1B: number;
  
  // TDS and Payments
  tdsAmount: number;
  advanceTax: number;
  
  // Calculations
  oldRegime: TaxCalculation;
  newRegime: TaxCalculation;
  recommendedRegime: 'old' | 'new';
}

// Format currency in Indian style
const formatCurrency = (amount: number): string => {
  const absAmount = Math.abs(amount);
  const formatted = absAmount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return amount < 0 ? `(${formatted})` : formatted;
};

export const generateTaxReport = (data: TaxReportData): void => {
  const doc = new jsPDF();
  
  // Simple, Professional Colors
  const navy = [25, 55, 109];        // Deep professional navy
  const darkGray = [52, 58, 64];     // Dark gray for text
  const mediumGray = [108, 117, 125]; // Medium gray
  const lightGray = [233, 236, 239];  // Light gray background
  const white = [255, 255, 255];      // White
  const green = [40, 167, 69];        // Success green
  const orange = [253, 126, 20];      // Warning orange
  
  let y = 20;
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  
  // Fixed positions for perfect alignment
  const labelX = margin + 5;
  const valueX = margin + 85;
  const amountX = pageWidth - margin - 5;
  
  // ==================== HEADER ====================
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 50, 'F');
  
  doc.setTextColor(...white);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.text('SAHNI & CO.', margin, 20);
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Chartered Accountants', margin, 28);
  doc.text('Tax Consultants & Financial Advisors', margin, 34);
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('TAX COMPUTATION REPORT', pageWidth - margin, 22, { align: 'right' });
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Assessment Year: ${data.assessmentYear}`, pageWidth - margin, 32, { align: 'right' });
  
  const reportDate = new Date().toLocaleDateString('en-IN');
  doc.setFontSize(7);
  doc.text(`Generated: ${reportDate}`, pageWidth - margin, 40, { align: 'right' });
  
  y = 60;
  
  // ==================== EXECUTIVE SUMMARY ====================
  doc.setFillColor(...lightGray);
  doc.rect(margin, y, contentWidth, 28, 'F');
  doc.setDrawColor(...navy);
  doc.setLineWidth(0.5);
  doc.rect(margin, y, contentWidth, 28, 'D');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...navy);
  doc.text('EXECUTIVE SUMMARY', labelX, y + 8);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...darkGray);
  
  const recommendedText = data.recommendedRegime.toUpperCase() + ' TAX REGIME';
  const savingAmount = Math.abs(data.oldRegime.totalTaxPayable - data.newRegime.totalTaxPayable);
  const netIncome = data.oldRegime.grossIncome - (data.recommendedRegime === 'old' ? data.oldRegime.totalTaxPayable : data.newRegime.totalTaxPayable);
  
  doc.text('Recommended Regime:', labelX, y + 15);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...green);
  doc.text(recommendedText, valueX, y + 15);
  
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...darkGray);
  doc.text('Tax Savings:', labelX, y + 21);
  doc.setFont('helvetica', 'bold');
  doc.text('₹ ' + formatCurrency(savingAmount), amountX, y + 21, { align: 'right' });
  
  doc.setFont('helvetica', 'normal');
  doc.text('Net Income:', labelX, y + 27);
  doc.setFont('helvetica', 'bold');
  doc.text('₹ ' + formatCurrency(netIncome), amountX, y + 27, { align: 'right' });
  
  y += 36;
  
  // ==================== TAXPAYER INFORMATION ====================
  doc.setFillColor(...navy);
  doc.rect(margin, y, contentWidth, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...white);
  doc.text('TAXPAYER INFORMATION', labelX, y + 6);
  
  y += 12;
  
  const taxpayerInfo = [
    ['PAN Number:', data.pan || 'Not Provided', 'Assessment Year:', data.assessmentYear],
    ['Full Name:', data.name || 'Not Provided', 'Category:', data.category.toUpperCase()],
    ['Residential Status:', data.residentialStatus.toUpperCase(), 'Age Category:', 
      data.age === 'below60' ? 'Below 60' : data.age === '60-79' ? '60-79 (Senior)' : '80+ (Super Senior)']
  ];
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...darkGray);
  
  taxpayerInfo.forEach((row, idx) => {
    if (idx % 2 === 0) {
      doc.setFillColor(...lightGray);
      doc.rect(margin, y - 2, contentWidth, 7, 'F');
    }
    
    doc.setFont('helvetica', 'bold');
    doc.text(row[0], labelX, y + 3);
    doc.setFont('helvetica', 'normal');
    doc.text(row[1], valueX - 10, y + 3);
    
    doc.setFont('helvetica', 'bold');
    doc.text(row[2], pageWidth / 2 + 5, y + 3);
    doc.setFont('helvetica', 'normal');
    doc.text(row[3], pageWidth / 2 + 50, y + 3);
    
    y += 7;
  });
  
  y += 5;
  
  // ==================== INCOME BREAKDOWN ====================
  doc.setFillColor(...navy);
  doc.rect(margin, y, contentWidth, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...white);
  doc.text('INCOME BREAKDOWN', labelX, y + 6);
  
  y += 12;
  
  const incomeItems = [
    ['Salary Income', data.salaryIncome],
    ['House Property Income', data.housePropertyIncome],
    ['Capital Gains', data.capitalGainsIncome],
    ['Business/Profession Income', data.businessIncome],
    ['Other Sources', data.otherIncome]
  ];
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...darkGray);
  
  incomeItems.forEach((item, idx) => {
    if (idx % 2 === 0) {
      doc.setFillColor(...lightGray);
      doc.rect(margin, y - 2, contentWidth, 7, 'F');
    }
    
    doc.text(item[0] as string, labelX, y + 3);
    doc.setFont('helvetica', 'bold');
    doc.text('₹ ' + formatCurrency(item[1] as number), amountX, y + 3, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    
    y += 7;
  });
  
  // Total Gross Income
  doc.setFillColor(...navy);
  doc.rect(margin, y, contentWidth, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...white);
  doc.text('GROSS TOTAL INCOME', labelX, y + 6);
  doc.text('₹ ' + formatCurrency(data.oldRegime.grossIncome), amountX, y + 6, { align: 'right' });
  
  y += 14;
  
  // ==================== DEDUCTIONS (OLD REGIME) ====================
  if (data.regime === 'old') {
    const deductions = [
      ['Section 80C - Investments', data.section80C],
      ['Section 80D - Health Insurance', data.section80D],
      ['Section 80E - Education Loan', data.section80E],
      ['Section 80G - Donations', data.section80G],
      ['Section 80EE - Home Loan', data.section80EE],
      ['Section 80CCD(1B) - NPS', data.section80CCD1B]
    ].filter(d => d[1] > 0);
    
    if (deductions.length > 0) {
      doc.setFillColor(...navy);
      doc.rect(margin, y, contentWidth, 9, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...white);
      doc.text('DEDUCTIONS (OLD REGIME)', labelX, y + 6);
      
      y += 12;
      
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...darkGray);
      
      deductions.forEach((item, idx) => {
        if (idx % 2 === 0) {
          doc.setFillColor(...lightGray);
          doc.rect(margin, y - 2, contentWidth, 7, 'F');
        }
        
        doc.text(item[0] as string, labelX, y + 3);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...green);
        doc.text('₹ ' + formatCurrency(item[1] as number), amountX, y + 3, { align: 'right' });
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...darkGray);
        
        y += 7;
      });
      
      const totalDeductions = deductions.reduce((sum, d) => sum + (d[1] as number), 0);
      
      doc.setFillColor(...green);
      doc.rect(margin, y, contentWidth, 9, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(...white);
      doc.text('TOTAL DEDUCTIONS', labelX, y + 6);
      doc.text('₹ ' + formatCurrency(totalDeductions), amountX, y + 6, { align: 'right' });
      
      y += 14;
    }
  }
  
  // Check if new page needed
  if (y > 210) {
    doc.addPage();
    y = 20;
  }
  
  // ==================== TAX COMPUTATION ====================
  doc.setFillColor(...navy);
  doc.rect(margin, y, contentWidth, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...white);
  doc.text('TAX COMPUTATION ANALYSIS', labelX, y + 6);
  
  y += 14;
  
  // Helper to render regime
  const renderRegime = (regime: TaxCalculation, title: string, color: number[]) => {
    doc.setFillColor(...color);
    doc.rect(margin, y, contentWidth, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...white);
    doc.text(title, labelX, y + 5.5);
    
    y += 11;
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...darkGray);
    
    doc.text('Taxable Income:', labelX, y + 3);
    doc.setFont('helvetica', 'bold');
    doc.text('₹ ' + formatCurrency(regime.taxableIncome), amountX, y + 3, { align: 'right' });
    
    y += 7;
    
    // Tax breakdown
    doc.setFont('helvetica', 'normal');
    regime.breakdown.forEach((slab, idx) => {
      if (idx % 2 === 0) {
        doc.setFillColor(250, 250, 250);
        doc.rect(margin + 3, y - 2, contentWidth - 6, 6, 'F');
      }
      
      doc.setFontSize(7);
      doc.text(`${slab.slab} @ ${slab.rate}`, labelX + 3, y + 2.5);
      doc.setFont('helvetica', 'bold');
      doc.text('₹ ' + formatCurrency(slab.tax), amountX - 3, y + 2.5, { align: 'right' });
      doc.setFont('helvetica', 'normal');
      
      y += 6;
    });
    
    y += 3;
    doc.setFontSize(8);
    
    const taxComponents = [
      ['Tax at Normal Rates', regime.totalTax],
      ['Add: Surcharge', regime.surcharge],
      ['Add: Health & Education Cess (4%)', regime.cess]
    ];
    
    taxComponents.forEach((comp, idx) => {
      if (idx % 2 === 0) {
        doc.setFillColor(...lightGray);
        doc.rect(margin, y - 2, contentWidth, 6, 'F');
      }
      
      doc.text(comp[0] as string, labelX, y + 2.5);
      doc.setFont('helvetica', 'bold');
      doc.text('₹ ' + formatCurrency(comp[1] as number), amountX, y + 2.5, { align: 'right' });
      doc.setFont('helvetica', 'normal');
      
      y += 6;
    });
    
    // Total
    doc.setFillColor(...color);
    doc.rect(margin, y, contentWidth, 9, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...white);
    doc.text(`TOTAL TAX - ${title}`, labelX, y + 6);
    doc.text('₹ ' + formatCurrency(regime.totalTaxPayable), amountX, y + 6, { align: 'right' });
    
    y += 13;
  };
  
  // Old Regime
  renderRegime(data.oldRegime, 'OLD REGIME', [67, 97, 238]);
  
  // New Regime
  renderRegime(data.newRegime, 'NEW REGIME', orange);
  
  // ==================== RECOMMENDATION ====================
  doc.setFillColor(...green);
  doc.rect(margin, y, contentWidth, 22, 'F');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...white);
  doc.text('✓ RECOMMENDED REGIME', labelX, y + 8);
  
  doc.setFontSize(14);
  doc.text(recommendedText, labelX, y + 16);
  
  const benefit = data.recommendedRegime === 'new' ? 
    data.oldRegime.totalTaxPayable - data.newRegime.totalTaxPayable :
    data.newRegime.totalTaxPayable - data.oldRegime.totalTaxPayable;
  
  doc.setFontSize(10);
  doc.text('Tax Benefit: ₹ ' + formatCurrency(Math.max(0, benefit)), amountX, y + 16, { align: 'right' });
  
  y += 28;
  
  // ==================== IMPORTANT DISCLAIMER ====================
  if (y > 220) {
    doc.addPage();
    y = 20;
  }
  
  doc.setFillColor(255, 243, 205);
  doc.setDrawColor(255, 193, 7);
  doc.setLineWidth(1.5);
  doc.rect(margin, y, contentWidth, 45, 'FD');
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(133, 100, 4);
  doc.text('⚠ IMPORTANT DISCLAIMER', labelX, y + 8);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...darkGray);
  
  const disclaimerText = [
    'This tax computation report is AUTO-GENERATED based on user-provided information and is intended',
    'for estimation and planning purposes only. This does NOT constitute professional tax advice.',
    '',
    'Tax calculations are based on current Income Tax Act provisions and may not reflect your complete',
    'tax situation. Individual circumstances, exemptions, and recent law changes can significantly affect',
    'actual tax liability.',
    '',
    'PROFESSIONAL CONSULTATION REQUIRED: Please consult a qualified Chartered Accountant',
    'before making any tax-related decisions or filing returns. For personalized tax planning and',
    'compliance services, contact Sahni & Co. at dinkarsahni@gmail.com'
  ];
  
  let disclaimerY = y + 15;
  disclaimerText.forEach(line => {
    doc.text(line, labelX, disclaimerY);
    disclaimerY += 3.5;
  });
  
  y += 52;
  
  // ==================== TAX PLANNING TIPS ====================
  doc.setFillColor(...navy);
  doc.rect(margin, y, contentWidth, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...white);
  doc.text('TAX PLANNING RECOMMENDATIONS', labelX, y + 6);
  
  y += 12;
  
  const tips = [
    'Review your regime choice annually as financial situations change',
    'Maintain proper documentation for all investments and deductions claimed',
    'Plan advance tax payments quarterly to avoid interest penalties',
    'Consider tax-saving investments before March 31st for maximum benefit',
    'Consult a CA for complex income sources or significant life changes'
  ];
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...darkGray);
  
  tips.forEach((tip, idx) => {
    if (idx % 2 === 0) {
      doc.setFillColor(...lightGray);
      doc.rect(margin, y - 2, contentWidth, 7, 'F');
    }
    
    doc.text(`${idx + 1}. ${tip}`, labelX, y + 3);
    y += 7;
  });
  
  // ==================== FOOTER ====================
  const footerY = pageHeight - 25;
  
  doc.setFillColor(245, 245, 245);
  doc.rect(0, footerY - 2, pageWidth, 27, 'F');
  
  doc.setDrawColor(...navy);
  doc.setLineWidth(0.8);
  doc.line(0, footerY - 2, pageWidth, footerY - 2);
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...navy);
  doc.text('SAHNI & CO. - CHARTERED ACCOUNTANTS', pageWidth / 2, footerY + 4, { align: 'center' });
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...mediumGray);
  doc.text('Professional Tax Computation & Advisory Services', pageWidth / 2, footerY + 10, { align: 'center' });
  doc.text('Email: dinkarsahni@gmail.com | Comprehensive Tax Solutions', pageWidth / 2, footerY + 15, { align: 'center' });
  
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(6);
  doc.text('This is a computer-generated document. For official advice, schedule a professional consultation.', pageWidth / 2, footerY + 20, { align: 'center' });
  
  // Save PDF
  const fileName = `Tax_Report_${data.pan}_${data.assessmentYear.replace('-', '_')}.pdf`;
  doc.save(fileName);
};
