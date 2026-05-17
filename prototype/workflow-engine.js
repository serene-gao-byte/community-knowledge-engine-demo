/**
 * Workflow Engine for Community Knowledge Engine Prototype
 * Manages navigation, state, and animations across 6 workflow steps
 */

class WorkflowEngine {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 6;
        this.stepData = [
            {
                number: 1,
                title: 'Major Post Detection',
                breadcrumb: 'Smart Triage & Routing › Major Post Detection',
                screenshot: '../assets/screenshots/1.1 Major Post.png',
                description: 'When a new consulting question is posted to the SAP Community, the Community Knowledge Engine immediately analyzes its content to determine if it represents a new topic or duplicates an existing discussion.',
                features: [
                    'Intelligent topic detection and classification',
                    'Major Post designation for new discussions',
                    'Related content identification',
                    'Automatic categorization'
                ],
                status: 'active',
                statusText: 'System Active - Monitoring'
            },
            {
                number: 2,
                title: 'Child Post Linking',
                breadcrumb: 'Smart Triage & Routing › Child Post Linking',
                screenshot: '../assets/screenshots/1.2 Child Post.png',
                description: 'The system detected this question is similar to an existing Major Post about payment approval workflows. It automatically posts a helpful response guiding the user to the consolidated discussion thread.',
                features: [
                    'Duplicate detection algorithm',
                    'Similarity matching with existing posts',
                    'Automatic response generation',
                    'Consolidated knowledge routing'
                ],
                status: 'active',
                statusText: 'System Active - Linking'
            },
            {
                number: 3,
                title: 'Automated Resolution',
                breadcrumb: 'Smart Triage & Routing › Automated Resolution',
                screenshot: '../assets/screenshots/2. Automated Resolution.png',
                description: 'The AI-powered resolution engine searches the knowledge base, including Community posts and KBAs, and synthesizes a comprehensive solution with configuration steps and best practices.',
                features: [
                    'Knowledge base search (posts & KBAs)',
                    'AI-powered solution synthesis',
                    'Automated response posting',
                    'Context-aware recommendations'
                ],
                status: 'processing',
                statusText: 'AI Processing - Generating Solution'
            },
            {
                number: 4,
                title: 'Intelligent Routing',
                breadcrumb: 'Smart Triage & Routing › Intelligent Routing',
                screenshot: '../assets/screenshots/3. Intelligent Routing.png',
                description: 'When automated resolution isn\'t sufficient, the system intelligently routes the question to the most qualified expert based on topic expertise, availability, and past resolution success rate.',
                features: [
                    'Expert matching algorithm',
                    'Expertise-based assignment',
                    'Email notification system',
                    'Priority-based routing'
                ],
                status: 'active',
                statusText: 'System Active - Routing to Expert'
            },
            {
                number: 5,
                title: 'Manual Resolution',
                breadcrumb: 'Knowledge Growth & Learning › Manual Resolution',
                screenshot: '../assets/screenshots/4. Manual Resolve.png',
                description: 'The expert provides a detailed, context-specific solution with code examples and step-by-step configuration instructions, adding value that enriches the community knowledge base.',
                features: [
                    'Expert knowledge capture',
                    'Detailed solution documentation',
                    'Code and configuration examples',
                    'Step-by-step instructions'
                ],
                status: 'active',
                statusText: 'Expert Active - Resolving'
            },
            {
                number: 6,
                title: 'Knowledge Update',
                breadcrumb: 'Knowledge Growth & Learning › Knowledge Update',
                screenshot: '../assets/screenshots/5. Community Knowledge Update.png',
                description: 'The solution is curated into the Major Post, making it immediately available for future automated resolutions. The learning system analyzes the interaction to improve both resolution accuracy and routing intelligence.',
                features: [
                    'Knowledge base consolidation',
                    'Major Post enhancement',
                    'Continuous learning integration',
                    'AI model retraining'
                ],
                status: 'active',
                statusText: 'System Active - Updating Knowledge'
            }
        ];
    }

    init() {
        this.updateUI();
        this.attachEventListeners();
        this.preloadImages();
        this.setupKeyboardShortcuts();
        console.log('Workflow Engine initialized');
    }

    updateUI() {
        const currentData = this.stepData[this.currentStep - 1];

        // Update header breadcrumb
        const breadcrumb = document.querySelector('.breadcrumb');
        if (breadcrumb) {
            breadcrumb.textContent = currentData.breadcrumb;
        }

        // Update progress dots
        document.querySelectorAll('.step-dot').forEach((dot, index) => {
            const stepNumber = index + 1;
            dot.classList.remove('active', 'completed');

            if (stepNumber < this.currentStep) {
                dot.classList.add('completed');
            } else if (stepNumber === this.currentStep) {
                dot.classList.add('active');
            }

            // Update connector
            const connector = dot.nextElementSibling;
            if (connector && connector.classList.contains('step-connector')) {
                connector.classList.toggle('completed', stepNumber < this.currentStep);
            }
        });

        // Update step label
        const stepLabel = document.querySelector('.step-label');
        if (stepLabel) {
            stepLabel.textContent = `Step ${this.currentStep} of ${this.totalSteps}: ${currentData.title}`;
        }

        // Update screenshot
        const screenshot = document.querySelector('.screenshot-container img');
        if (screenshot) {
            screenshot.src = currentData.screenshot;
            screenshot.alt = currentData.title;
        }

        // Update context panel
        const stepNumber = document.querySelector('.step-number');
        if (stepNumber) {
            stepNumber.textContent = `STEP ${this.currentStep}`;
        }

        const stepTitle = document.querySelector('.step-title');
        if (stepTitle) {
            stepTitle.textContent = currentData.title;
        }

        const sectionContent = document.querySelector('.section-content');
        if (sectionContent) {
            sectionContent.textContent = currentData.description;
        }

        const featuresList = document.querySelector('.features-list');
        if (featuresList) {
            featuresList.innerHTML = currentData.features
                .map(feature => `<li>${feature}</li>`)
                .join('');
        }

        const statusIndicator = document.querySelector('.status-indicator');
        if (statusIndicator) {
            statusIndicator.className = `status-indicator ${currentData.status}`;
            statusIndicator.innerHTML = `
                <div class="status-dot"></div>
                ${currentData.statusText}
            `;
        }

        // Update button states
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        if (prevBtn) {
            prevBtn.disabled = this.currentStep === 1;
        }

        if (nextBtn) {
            nextBtn.disabled = this.currentStep === this.totalSteps;
        }

        // Trigger animations
        this.playAnimations();
    }

    playAnimations() {
        const screenshot = document.querySelector('.screenshot-container');
        const contextPanel = document.querySelector('.context-panel');

        // Remove animation classes
        screenshot?.classList.remove('fade-in');
        contextPanel?.classList.remove('slide-in');

        // Trigger reflow
        void screenshot?.offsetWidth;

        // Add animation classes
        screenshot?.classList.add('fade-in');
        contextPanel?.classList.add('slide-in');
    }

    nextStep() {
        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.updateUI();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            // Redirect to impact slide
            window.location.href = '../slides/03-impact.html';
        }
    }

    previousStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateUI();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    navigateToStep(stepNum) {
        if (stepNum >= 1 && stepNum <= this.totalSteps) {
            this.currentStep = stepNum;
            this.updateUI();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    restart() {
        this.currentStep = 1;
        this.updateUI();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    preloadImages() {
        // Preload all screenshots for smooth transitions
        this.stepData.forEach(step => {
            const img = new Image();
            img.src = step.screenshot;
        });
        console.log('Images preloaded');
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Prevent default for navigation keys
            if ([' ', 'ArrowRight', 'ArrowLeft'].includes(e.key)) {
                e.preventDefault();
            }

            switch(e.key) {
                case ' ':
                case 'ArrowRight':
                    this.nextStep();
                    break;
                case 'ArrowLeft':
                    this.previousStep();
                    break;
                case 'r':
                case 'R':
                    this.restart();
                    break;
                case 'Escape':
                    window.location.href = '../launcher.html';
                    break;
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                    this.navigateToStep(parseInt(e.key));
                    break;
            }
        });
    }

    attachEventListeners() {
        // Navigation buttons
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const restartBtn = document.getElementById('restart-btn');

        prevBtn?.addEventListener('click', () => this.previousStep());
        nextBtn?.addEventListener('click', () => this.nextStep());
        restartBtn?.addEventListener('click', () => this.restart());

        // Progress dots
        document.querySelectorAll('.step-dot').forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.navigateToStep(index + 1);
            });
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const engine = new WorkflowEngine();
    engine.init();
});
