// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navButtons = document.querySelector('.nav-buttons');

menuToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navButtons.style.display = navButtons.style.display === 'flex' ? 'none' : 'flex';
    
    if (window.innerWidth <= 768) {
        if (navLinks.style.display === 'flex') {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'white';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            
            navButtons.style.flexDirection = 'column';
            navButtons.style.position = 'absolute';
            navButtons.style.top = 'calc(100% + 200px)';
            navButtons.style.left = '20px';
            navButtons.style.right = '20px';
            navButtons.style.gap = '10px';
        }
    }
});

// Calculator Functionality
function updateCalculator() {
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const loanTerm = parseFloat(document.getElementById('loanTerm').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value) / 100 / 12;
    
    // Format display values
    document.getElementById('loanAmountValue').textContent = loanAmount.toLocaleString();
    document.getElementById('loanTermValue').textContent = loanTerm;
    document.getElementById('interestRateValue').textContent = (interestRate * 12 * 100).toFixed(1);
    
    // Calculate monthly payment
    const monthlyPayment = (loanAmount * interestRate * Math.pow(1 + interestRate, loanTerm)) / 
                          (Math.pow(1 + interestRate, loanTerm) - 1);
    
    const totalPayment = monthlyPayment * loanTerm;
    const totalInterest = totalPayment - loanAmount;
    
    // Update results
    document.getElementById('monthlyPayment').textContent = 
        `$${monthlyPayment.toFixed(2)}`;
    document.getElementById('totalPayment').textContent = 
        `$${totalPayment.toFixed(2)}`;
    document.getElementById('totalInterest').textContent = 
        `$${totalInterest.toFixed(2)}`;
}

// Initialize calculator
document.addEventListener('DOMContentLoaded', () => {
    updateCalculator();
    
    // Add event listeners to calculator inputs
    document.getElementById('loanAmount').addEventListener('input', updateCalculator);
    document.getElementById('loanTerm').addEventListener('input', updateCalculator);
    document.getElementById('interestRate').addEventListener('input', updateCalculator);
    
    // Tab switching
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            // Add logic for different calculator types here
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements you want to animate
    document.querySelectorAll('.product-card, .feature').forEach(el => {
        observer.observe(el);
    });
});

// Form submission handling
document.querySelectorAll('button[type="submit"]').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get form data
        const form = this.closest('form');
        if (!form) return;
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate and submit
        if (validateForm(data)) {
            submitForm(data);
        }
    });
});

function validateForm(data) {
    // Add form validation logic
    return true;
}

function submitForm(data) {
    // Add form submission logic (API call, etc.)
    console.log('Form submitted:', data);
    alert('Thank you for your interest! We\'ll contact you soon.');
}

// Real-time data updates (example for dashboard)
function updateLiveData() {
    // This would typically fetch from an API
    const metrics = [
        { id: 'totalBalance', value: '$45,287.50' },
        { id: 'monthlySpending', value: '$3,240.00' }
    ];
    
    metrics.forEach(metric => {
        const element = document.getElementById(metric.id);
        if (element) {
            element.textContent = metric.value;
        }
    });
}

// Update data every 30 seconds
setInterval(updateLiveData, 30000);