// script.js
// Data for the application
const servicesData = [
    {
        icon: 'fas fa-mobile-alt',
        title: 'डिजिटल डेटा संग्रह',
        features: [
            'मोबाइल ऐप और डिजिटल KYC के माध्यम से किसान डेटा एकत्रित करना',
            'सरकारी डेटाबेस (PM-KISAN, e-NAM, मृदा स्वास्थ्य कार्ड) के साथ एकीकरण',
            'किसान की प्रोफ़ाइल, भूमि जोत, फसल इतिहास का डिजिटलीकरण'
        ]
    },
    {
        icon: 'fas fa-satellite',
        title: 'उन्नत डेटा विश्लेषण',
        features: [
            'उपग्रह इमेजरी द्वारा फसल स्वास्थ्य मॉनिटरिंग (NDVI)',
            'मौसम पैटर्न और जोखिम भविष्यवाणी',
            'IoT सेंसर के माध्यम से मृदा नमी और स्वास्थ्य डेटा'
        ]
    },
    {
        icon: 'fas fa-brain',
        title: 'AI क्रेडिट स्कोरिंग',
        features: [
            'पारंपरिक + गैर-पारंपरिक डेटासेट पर AI/ML मॉडल',
            'फसल-विशिष्ट जोखिम मूल्यांकन',
            'स्पष्ट और समझने योग्य क्रेडिट स्कोर कारण'
        ]
    },
    {
        icon: 'fas fa-bolt',
        title: 'स्वचालित ऋण स्वीकृति',
        features: [
            'बैंकों, सहकारी समितियों और NBFCs के साथ API एकीकरण',
            'त्वरित ऋण वितरण मिनटों में',
            'Kisan Credit Card (KCC) अपडेट और प्रबंधन'
        ]
    },
    {
        icon: 'fas fa-shield-alt',
        title: 'पारदर्शिता और सुरक्षा',
        features: [
            'ब्लॉकचेन-सुरक्षित ऋण इतिहास',
            'निष्पक्षता और नैतिकता सुनिश्चित करना',
            'शिकायत निवारण तंत्र'
        ]
    },
    {
        icon: 'fas fa-chart-line',
        title: 'बाजार कनेक्शन',
        features: [
            'वास्तविक समय की मंडी की कीमतें',
            'e-NAM के माध्यम से प्रत्यक्ष बिक्री',
            'लाभकारी बाजारों तक सीधी पहुंच'
        ]
    }
];

const bankData = {
    sbi: {
        name: 'स्टेट बैंक ऑफ इंडिया',
        loanAmount: '₹90,666',
        interestRate: '7.5% - 9.5%',
        processingTime: '15-20 दिन',
        maxAmount: '₹500,000'
    },
    hdfc: {
        name: 'HDFC बैंक',
        loanAmount: '₹85,000',
        interestRate: '8.0% - 10.6%',
        processingTime: '10-15 दिन',
        maxAmount: '₹450,000'
    },
    pnb: {
        name: 'पंजाब नेशनल बैंक',
        loanAmount: '₹95,000',
        interestRate: '7.0% - 9.0%',
        processingTime: '10-15 दिन',
        maxAmount: '₹550,000'
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initServices();
    initNavigation();
    initTabs();
    initModals();
    initForms();
    initQuickLinks();
    initBankApplication();
    
    // Set initial language
    setLanguage('hi');
});

// Initialize services section
function initServices() {
    const servicesGrid = document.querySelector('.services-grid');
    
    servicesData.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        
        serviceCard.innerHTML = `
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <div class="service-content">
                <h3>${service.title}</h3>
                <ul>
                    ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        `;
        
        servicesGrid.appendChild(serviceCard);
    });
}

// Initialize navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('nav a');
    const contentSections = document.querySelectorAll('main > section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Get the content to show
            const contentId = this.getAttribute('data-content') + '-content';
            
            // Hide all content sections
            contentSections.forEach(section => {
                section.style.display = 'none';
            });
            
            // Show the selected content section
            const targetSection = document.getElementById(contentId);
            if (targetSection) {
                targetSection.style.display = 'block';
            }
        });
    });
}

// Initialize tab functionality
function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Hide all tab contents
            const tabContents = document.querySelectorAll('.tab-content');
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            
            // Show the selected tab content
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Initialize modals
function initModals() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const closeButtons = document.querySelectorAll('.close');
    
    // Login button click
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            loginModal.style.display = 'block';
        });
    }
    
    // Register button click
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            registerModal.style.display = 'block';
        });
    }
    
    // Close buttons
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
        });
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
        }
    });
}

// Initialize forms
function initForms() {
    const loanForm = document.getElementById('loan-application-form');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    // Loan application form
    if (loanForm) {
        loanForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const fullName = document.getElementById('fullName').value;
            const aadhar = document.getElementById('aadhar').value;
            const phone = document.getElementById('phone').value;
            const landArea = document.getElementById('landArea').value;
            const cropType = document.getElementById('cropType').value;
            const loanAmount = document.getElementById('loanAmount').value;
            const loanPurpose = document.getElementById('loanPurpose').value;
            const terms = document.getElementById('terms').checked;
            
            if (!terms) {
                alert('कृपया नियम और शर्तों से सहमत हों');
                return;
            }
            
            // Show assessment section
            document.getElementById('assessment-content').style.display = 'block';
            
            // Hide other sections
            document.querySelectorAll('main > section').forEach(section => {
                if (section.id !== 'assessment-content') {
                    section.style.display = 'none';
                }
            });
            
            // Update navigation
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
            });
        });
    }
    
    // Login form
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('लॉगिन सफल! डैशबोर्ड पर रीडायरेक्ट किया जा रहा है...');
            document.getElementById('loginModal').style.display = 'none';
        });
    }
    
    // Register form
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('पंजीकरण सफल! कृपया अपना अकाउंट सक्रिय करने के लिए OTP सत्यापन करें।');
            document.getElementById('registerModal').style.display = 'none';
        });
    }
}

// Initialize quick links
function initQuickLinks() {
    const quickLinks = document.querySelectorAll('.link-card');
    const checkScoreBtn = document.getElementById('checkScoreBtn');
    const applyLoanBtn = document.getElementById('applyLoanBtn');
    
    // Quick link cards
    quickLinks.forEach(link => {
        link.addEventListener('click', function() {
            const linkType = this.getAttribute('data-link');
            
            switch(linkType) {
                case 'pmkisan':
                    alert('PM-KISAN पोर्टल पर रीडायरेक्ट किया जा रहा है...');
                    break;
                case 'enam':
                    alert('e-NAM पोर्टल पर रीडायरेक्ट किया जा रहा है...');
                    break;
                case 'soil':
                    alert('मृदा स्वास्थ्य कार्ड पोर्टल पर रीडायरेक्ट किया जा रहा है...');
                    break;
                case 'insurance':
                    alert('फसल बीमा पोर्टल पर रीडायरेक्ट किया जा रहा है...');
                    break;
            }
        });
    });
    
    // Check score button
    if (checkScoreBtn) {
        checkScoreBtn.addEventListener('click', function() {
            // Show credit score section
            document.querySelector('nav a[data-content="score"]').click();
        });
    }
    
    // Apply loan button
    if (applyLoanBtn) {
        applyLoanBtn.addEventListener('click', function() {
            // Show loan application section
            document.getElementById('apply-content').style.display = 'block';
            
            // Hide other sections
            document.querySelectorAll('main > section').forEach(section => {
                if (section.id !== 'apply-content') {
                    section.style.display = 'none';
                }
            });
            
            // Update navigation
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
            });
        });
    }
}

// Initialize bank application functionality
function initBankApplication() {
    const applyBankBtns = document.querySelectorAll('.apply-bank-btn');
    const bankDetailsBtns = document.querySelectorAll('.bank-details-btn');
    const cancelApplicationBtn = document.getElementById('cancel-application');
    const backToResultsBtn = document.getElementById('back-to-results');
    const downloadApplicationBtn = document.getElementById('download-application');
    const bankApplicationForm = document.getElementById('bank-loan-application-form');
    
    // Apply bank button click
    applyBankBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const bank = this.getAttribute('data-bank');
            showBankApplication(bank);
        });
    });
    
    // Bank details button click
    bankDetailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const bank = this.getAttribute('data-bank');
            alert(`${bankData[bank].name} के बारे में अधिक जानकारी लोड की जा रही है...`);
        });
    });
    
    // Cancel application button
    if (cancelApplicationBtn) {
        cancelApplicationBtn.addEventListener('click', function() {
            if (confirm('क्या आप वाकई इस आवेदन को रद्द करना चाहते हैं?')) {
                document.getElementById('assessment-content').style.display = 'block';
                document.getElementById('bank-application-content').style.display = 'none';
            }
        });
    }
    
    // Back to results button
    if (backToResultsBtn) {
        backToResultsBtn.addEventListener('click', function() {
            document.getElementById('assessment-content').style.display = 'block';
            document.getElementById('application-success-content').style.display = 'none';
        });
    }
    
    // Download application button
    if (downloadApplicationBtn) {
        downloadApplicationBtn.addEventListener('click', function() {
            alert('आवेदन डाउनलोड किया जा रहा है...');
            // In a real application, this would generate and download a PDF
        });
    }
    
    // Bank application form submission
    if (bankApplicationForm) {
        bankApplicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const repaymentTenure = document.getElementById('repayment-tenure').value;
            const loanPurpose = document.getElementById('loan-purpose').value;
            const monthlyIncome = document.getElementById('monthly-income').value;
            const guarantorName = document.getElementById('guarantor-name').value;
            const guarantorContact = document.getElementById('guarantor-contact').value;
            const bankAccount = document.getElementById('bank-account').value;
            const ifscCode = document.getElementById('ifsc-code').value;
            
            if (!repaymentTenure || !loanPurpose || !monthlyIncome || !guarantorName || 
                !guarantorContact || !bankAccount || !ifscCode) {
                alert('कृपया सभी आवश्यक फ़ील्ड भरें');
                return;
            }
            
            showApplicationSuccess();
        });
    }
}

// Show bank application form
function showBankApplication(bank) {
    const bankInfo = bankData[bank];
    
    // Update form with bank details
    document.getElementById('bank-name').textContent = bankInfo.name;
    document.getElementById('loan-amount-value').textContent = bankInfo.loanAmount;
    document.getElementById('interest-rate-value').textContent = bankInfo.interestRate;
    document.getElementById('processing-time-value').textContent = bankInfo.processingTime;
    
    // Show bank application section
    document.getElementById('bank-application-content').style.display = 'block';
    
    // Hide other sections
    document.querySelectorAll('main > section').forEach(section => {
        if (section.id !== 'bank-application-content') {
            section.style.display = 'none';
        }
    });
}

// Show application success screen
function showApplicationSuccess() {
    // Update success screen with application details
    document.getElementById('success-bank-name').textContent = document.getElementById('bank-name').textContent;
    document.getElementById('success-loan-amount').textContent = document.getElementById('loan-amount-value').textContent;
    document.getElementById('success-interest-rate').textContent = document.getElementById('interest-rate-value').textContent;
    document.getElementById('success-processing-time').textContent = document.getElementById('processing-time-value').textContent;
    
    // Generate random application ID
    const appId = 'STA' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('application-id-value').textContent = appId;
    
    // Show success section
    document.getElementById('application-success-content').style.display = 'block';
    
    // Hide other sections
    document.querySelectorAll('main > section').forEach(section => {
        if (section.id !== 'application-success-content') {
            section.style.display = 'none';
        }
    });
}

// Language switching functionality
function setLanguage(lang) {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    // Update active language button
    langButtons.forEach(button => {
        if (button.getAttribute('data-lang') === lang) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
    
    // In a real application, this would load language-specific content
    // For this demo, we'll just show an alert
    if (lang !== 'hi') {
        alert(`Language switched to ${lang}. In a real application, this would load ${lang} content.`);
    }
}

// Add event listeners for language buttons
document.querySelectorAll('.lang-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const lang = this.getAttribute('data-lang');
        setLanguage(lang);
    });
});

// Simulate credit score calculation
function simulateCreditScoreCalculation() {
    const factors = [
        { name: "Repayment History", weight: 0.3, value: 0.95 },
        { name: "Crop Yield Potential", weight: 0.25, value: 0.88 },
        { name: "Weather Risk", weight: 0.15, value: 0.75 },
        { name: "Market Conditions", weight: 0.2, value: 0.82 },
        { name: "Farm Diversification", weight: 0.1, value: 0.90 }
    ];
    
    let score = 0;
    factors.forEach(factor => {
        score += factor.weight * factor.value * 100;
    });
    
    return Math.round(score);
}

// Initialize with a simulated score
document.addEventListener('DOMContentLoaded', function() {
    const score = simulateCreditScoreCalculation();
    const scoreElements = document.querySelectorAll('.score-value, .metric-value');
    
    scoreElements.forEach(element => {
        if (element.classList.contains('score-value') || element.classList.contains('metric-value')) {
            element.textContent = score;
        }
    });
});