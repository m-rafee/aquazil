// DOM Elements
const languageToggle = document.getElementById('language-toggle');
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        const loginBtn = document.getElementById('login-btn');
        const mobileLoginBtn = document.getElementById('mobile-login-btn');
        const loginModal = document.getElementById('login-modal');
        const closeModalBtn = document.getElementById('close-modal-btn');
        const toggleAuthModeBtn = document.getElementById('toggle-auth-mode-btn');
        const authSubmitBtn = document.getElementById('auth-submit-btn');
        const passwordField = document.getElementById('password-field');
        const confirmPasswordField = document.getElementById('confirm-password-field');
        const rememberMeField = document.getElementById('remember-me-field');
        const authForm = document.getElementById('auth-form');
        
        // Navigation links
        const homeLink = document.getElementById('home-link');
        const servicesLink = document.getElementById('services-link');
        const chatLink = document.getElementById('chat-link');
        const uploadLink = document.getElementById('upload-link');
        const mobileHomeLink = document.getElementById('mobile-home-link');
        const mobileServicesLink = document.getElementById('mobile-services-link');
        const mobileChatLink = document.getElementById('mobile-chat-link');
        const mobileUploadLink = document.getElementById('mobile-upload-link');
        
        // Sections
        const homeSection = document.getElementById('home-section');
        const servicesSection = document.getElementById('services-section');
        const chatSection = document.getElementById('chat-section');
        const uploadSection = document.getElementById('upload-section');
        
        // Chat elements
        const chatInput = document.getElementById('chat-input');
        const sendMessageBtn = document.getElementById('send-message-btn');
        const chatMessages = document.getElementById('chat-messages');
        
        // File upload elements
        const fileUpload = document.getElementById('file-upload');
        const dropzone = document.getElementById('dropzone');
        const selectedFiles = document.getElementById('selected-files');
        const documentUploadForm = document.getElementById('document-upload-form');
        
        // Language state
        let isArabic = false;
        
        // Auth mode state (login/register)
        let isLoginMode = true;
        
        // Mobile menu toggle
        mobileMenuButton.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                mobileMenuButton.innerHTML = `
                    <svg class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                `;
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenuButton.innerHTML = `
                    <svg class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                `;
            }
        });
        
        // Login modal toggle
        loginBtn.addEventListener('click', () => {
            loginModal.classList.remove('hidden');
        });
        
        mobileLoginBtn.addEventListener('click', () => {
            loginModal.classList.remove('hidden');
            mobileMenu.classList.add('hidden');
            mobileMenuButton.innerHTML = `
                <svg class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            `;
        });
        
        closeModalBtn.addEventListener('click', () => {
            loginModal.classList.add('hidden');
        });
        
        // Toggle between login and register modes
        toggleAuthModeBtn.addEventListener('click', () => {
            isLoginMode = !isLoginMode;
            
            if (isLoginMode) {
                authSubmitBtn.textContent = 'Login';
                toggleAuthModeBtn.textContent = 'Register instead';
                confirmPasswordField.classList.add('hidden');
                rememberMeField.classList.remove('hidden');
            } else {
                authSubmitBtn.textContent = 'Register';
                toggleAuthModeBtn.textContent = 'Login instead';
                confirmPasswordField.classList.remove('hidden');
                rememberMeField.classList.add('hidden');
            }
        });
        
        // Form submission
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Here you would typically send the data to your backend
            alert(isLoginMode ? 'Login functionality would be implemented here' : 'Registration functionality would be implemented here');
            loginModal.classList.add('hidden');
        });
        
        // Navigation
        function showSection(section) {
            // Hide all sections
            homeSection.classList.add('hidden');
            servicesSection.classList.add('hidden');
            chatSection.classList.add('hidden');
            uploadSection.classList.add('hidden');
            
            // Reset all nav links
            homeLink.classList.remove('border-indigo-500', 'text-gray-900');
            homeLink.classList.add('border-transparent', 'text-gray-500', 'hover:border-gray-300', 'hover:text-gray-700');
            servicesLink.classList.remove('border-indigo-500', 'text-gray-900');
            servicesLink.classList.add('border-transparent', 'text-gray-500', 'hover:border-gray-300', 'hover:text-gray-700');
            chatLink.classList.remove('border-indigo-500', 'text-gray-900');
            chatLink.classList.add('border-transparent', 'text-gray-500', 'hover:border-gray-300', 'hover:text-gray-700');
            uploadLink.classList.remove('border-indigo-500', 'text-gray-900');
            uploadLink.classList.add('border-transparent', 'text-gray-500', 'hover:border-gray-300', 'hover:text-gray-700');
            
            mobileHomeLink.classList.remove('bg-indigo-50', 'border-indigo-500', 'text-indigo-700');
            mobileHomeLink.classList.add('border-transparent', 'text-gray-500', 'hover:bg-gray-50', 'hover:border-gray-300', 'hover:text-gray-700');
            mobileServicesLink.classList.remove('bg-indigo-50', 'border-indigo-500', 'text-indigo-700');
            mobileServicesLink.classList.add('border-transparent', 'text-gray-500', 'hover:bg-gray-50', 'hover:border-gray-300', 'hover:text-gray-700');
            mobileChatLink.classList.remove('bg-indigo-50', 'border-indigo-500', 'text-indigo-700');
            mobileChatLink.classList.add('border-transparent', 'text-gray-500', 'hover:bg-gray-50', 'hover:border-gray-300', 'hover:text-gray-700');
            mobileUploadLink.classList.remove('bg-indigo-50', 'border-indigo-500', 'text-indigo-700');
            mobileUploadLink.classList.add('border-transparent', 'text-gray-500', 'hover:bg-gray-50', 'hover:border-gray-300', 'hover:text-gray-700');
            
            // Show selected section and update nav
            switch(section) {
                case 'home':
                    homeSection.classList.remove('hidden');
                    homeLink.classList.remove('border-transparent', 'text-gray-500', 'hover:border-gray-300', 'hover:text-gray-700');
                    homeLink.classList.add('border-indigo-500', 'text-gray-900');
                    mobileHomeLink.classList.remove('border-transparent', 'text-gray-500', 'hover:bg-gray-50', 'hover:border-gray-300', 'hover:text-gray-700');
                    mobileHomeLink.classList.add('bg-indigo-50', 'border-indigo-500', 'text-indigo-700');
                    break;
                case 'services':
                    servicesSection.classList.remove('hidden');
                    servicesLink.classList.remove('border-transparent', 'text-gray-500', 'hover:border-gray-300', 'hover:text-gray-700');
                    servicesLink.classList.add('border-indigo-500', 'text-gray-900');
                    mobileServicesLink.classList.remove('border-transparent', 'text-gray-500', 'hover:bg-gray-50', 'hover:border-gray-300', 'hover:text-gray-700');
                    mobileServicesLink.classList.add('bg-indigo-50', 'border-indigo-500', 'text-indigo-700');
                    break;
                case 'chat':
                    chatSection.classList.remove('hidden');
                    chatLink.classList.remove('border-transparent', 'text-gray-500', 'hover:border-gray-300', 'hover:text-gray-700');
                    chatLink.classList.add('border-indigo-500', 'text-gray-900');
                    mobileChatLink.classList.remove('border-transparent', 'text-gray-500', 'hover:bg-gray-50', 'hover:border-gray-300', 'hover:text-gray-700');
                    mobileChatLink.classList.add('bg-indigo-50', 'border-indigo-500', 'text-indigo-700');
                    break;
                case 'upload':
                    uploadSection.classList.remove('hidden');
                    uploadLink.classList.remove('border-transparent', 'text-gray-500', 'hover:border-gray-300', 'hover:text-gray-700');
                    uploadLink.classList.add('border-indigo-500', 'text-gray-900');
                    mobileUploadLink.classList.remove('border-transparent', 'text-gray-500', 'hover:bg-gray-50', 'hover:border-gray-300', 'hover:text-gray-700');
                    mobileUploadLink.classList.add('bg-indigo-50', 'border-indigo-500', 'text-indigo-700');
                    break;
            }
        }
        
        // Set up navigation event listeners
        homeLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('home');
        });
        
        servicesLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('services');
        });
        
        chatLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('chat');
        });
        
        uploadLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('upload');
        });
        
        mobileHomeLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('home');
        });
        
        mobileServicesLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('services');
        });
        
        mobileChatLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('chat');
        });
        
        mobileUploadLink.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('upload');
        });
        
        // Initialize with home section
        showSection('home');
        
        // Chat functionality
        sendMessageBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        function sendMessage() {
            const message = chatInput.value.trim();
            if (message === '') return;
            
            // Add user message to chat
            addMessageToChat(message, 'user');
            chatInput.value = '';
            
            // Show typing indicator
            showTypingIndicator();
            
            // Simulate AI response after a delay
            setTimeout(() => {
                removeTypingIndicator();
                const response = getAIResponse(message);
                addMessageToChat(response, 'ai');
                
                // Scroll to bottom of chat
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
        }
        
        function addMessageToChat(message, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('flex', 'mb-4');
            
            if (sender === 'user') {
                messageDiv.classList.add('justify-end');
                messageDiv.innerHTML = `
                    <div class="bg-indigo-100 rounded-lg p-3 max-w-xs md:max-w-md">
                        <p class="text-sm text-gray-800">${message}</p>
                    </div>
                    <div class="flex-shrink-0 ml-3">
                        <div class="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                            <i class="fas fa-user text-indigo-600"></i>
                        </div>
                    </div>
                `;
            } else {
                messageDiv.innerHTML = `
                    <div class="flex-shrink-0 mr-3">
                        <div class="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                            <i class="fas fa-robot text-indigo-600"></i>
                        </div>
                    </div>
                    <div class="bg-indigo-50 rounded-lg p-3 max-w-xs md:max-w-md">
                        <p class="text-sm text-gray-800">${message}</p>
                    </div>
                `;
            }
            
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        function showTypingIndicator() {
            const typingDiv = document.createElement('div');
            typingDiv.classList.add('flex', 'mb-4');
            typingDiv.id = 'typing-indicator';
            typingDiv.innerHTML = `
                <div class="flex-shrink-0 mr-3">
                    <div class="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                        <i class="fas fa-robot text-indigo-600"></i>
                    </div>
                </div>
                <div class="bg-indigo-50 rounded-lg p-3">
                    <div class="typing-indicator">
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                        <div class="typing-dot"></div>
                    </div>
                </div>
            `;
            
            chatMessages.appendChild(typingDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        function removeTypingIndicator() {
            const typingIndicator = document.getElementById('typing-indicator');
            if (typingIndicator) {
                typingIndicator.remove();
            }
        }
        
        function getAIResponse(message) {
            // Simple static responses - in a real app, this would call an API
            const lowerMessage = message.toLowerCase();
            
            if (lowerMessage.includes('visa') || lowerMessage.includes('entry permit')) {
                return "For UAE visa processing, you'll typically need: 1) Passport copy, 2) Passport-size photo, 3) Completed application form, and 4) Supporting documents depending on visa type. Would you like more specific information about a particular visa type?";
            } else if (lowerMessage.includes('business') || lowerMessage.includes('company') || lowerMessage.includes('setup')) {
                return "Setting up a business in the UAE requires deciding between mainland, free zone, or offshore. Key steps include: 1) Choosing a legal structure, 2) Selecting a trade name, 3) Applying for licenses, and 4) Completing registration. Would you like information about a specific free zone?";
            } else if (lowerMessage.includes('attestation') || lowerMessage.includes('certificate') || lowerMessage.includes('document')) {
                return "Document attestation in the UAE typically involves: 1) Notarization in home country, 2) Ministry of Foreign Affairs attestation, 3) UAE Embassy legalization, and 4) MOFA attestation in UAE. The exact process depends on the document type. Can you specify which documents you need attested?";
            } else if (lowerMessage.includes('pro') || lowerMessage.includes('government') || lowerMessage.includes('service')) {
                return "Our PRO services can assist with: 1) Visa processing, 2) Labor card applications, 3) Emirates ID processing, 4) Medical and biometric appointments, and 5) All other government-related documentation. What specific PRO service do you require?";
            } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
                return "Hello! How can I assist you with UAE documentation services today?";
            } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
                return "You're welcome! Is there anything else I can help you with?";
            } else {
                return "I'm an AI assistant specialized in UAE documentation services. I can help with visa processing, business setup, document attestation, and PRO services. Please ask me a more specific question about these services.";
            }
        }
        
        // File upload functionality
        fileUpload.addEventListener('change', handleFileSelect);
        
        // Drag and drop functionality
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, preventDefaults, false);
        });
        
        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        
        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, highlight, false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, unhighlight, false);
        });
        
        function highlight() {
            dropzone.classList.add('border-indigo-500', 'bg-indigo-50');
        }
        
        function unhighlight() {
            dropzone.classList.remove('border-indigo-500', 'bg-indigo-50');
        }
        
        dropzone.addEventListener('drop', handleDrop, false);
        
        function handleDrop(e) {
            const dt = e.dataTransfer;
            const files = dt.files;
            handleFileSelect({ target: { files } });
        }
        
        function handleFileSelect(e) {
            const files = e.target.files;
            if (files.length === 0) {
                selectedFiles.textContent = 'No files selected';
                return;
            }
            
            let fileList = '';
            for (let i = 0; i < files.length; i++) {
                fileList += `${files[i].name} (${formatFileSize(files[i].size)})`;
                if (i < files.length - 1) fileList += ', ';
            }
            
            selectedFiles.textContent = fileList;
        }
        
        function formatFileSize(bytes) {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        }
        
        // Document upload form submission
        documentUploadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate form
            if (!fileUpload.files || fileUpload.files.length === 0) {
                alert('Please select at least one file to upload');
                return;
            }
            
            if (!document.getElementById('terms-checkbox').checked) {
                alert('Please agree to the terms and conditions');
                return;
            }
            
            // In a real app, this would send the files to the backend
            alert('Files would be uploaded to the server in a real implementation');
            
            // Reset form
            documentUploadForm.reset();
            selectedFiles.textContent = 'No files selected';
        });
        
        // Language toggle functionality
        languageToggle.addEventListener('click', () => {
            isArabic = !isArabic;
            toggleLanguage();
        });
        
        function toggleLanguage() {
            // Toggle direction and text alignment
            document.body.classList.toggle('rtl', isArabic);
            
            // Update UI elements based on language
            if (isArabic) {
                // Update navigation
                homeLink.textContent = 'الرئيسية';
                servicesLink.textContent = 'الخدمات';
                chatLink.textContent = 'المساعد الذكي';
                uploadLink.textContent = 'رفع المستندات';
                loginBtn.textContent = 'تسجيل الدخول / تسجيل';
                
                // Update home section
                document.getElementById('home-subtitle').textContent = 'خدمات مستندات الإمارات';
                document.getElementById('home-title').textContent = 'معالجة المستندات المبسطة في الإمارات';
                document.getElementById('home-description').textContent = 'منصتنا المدعومة بالذكاء الاصطناعي تبسط معالجة التأشيرات وإعداد الأعمال وتصديق المستندات والمزيد. احصل على مساعدة الخبراء لجميع احتياجاتك من مستندات الإمارات.';
                
                // Update service cards
                document.getElementById('visa-title').textContent = 'معالجة التأشيرة';
                document.getElementById('visa-description').textContent = 'معالجة سريعة وموثوقة لتأشيرات الإمارات لجميع الجنسيات وأنواع التأشيرات.';
                document.getElementById('visa-learn-more').textContent = 'معرفة المزيد →';
                
                document.getElementById('business-title').textContent = 'إعداد الأعمال';
                document.getElementById('business-description').textContent = 'مساعدة كاملة لتكوين الشركة في المناطق الحرة والبر الرئيسي في الإمارات.';
                document.getElementById('business-learn-more').textContent = 'معرفة المزيد →';
                
                document.getElementById('attestation-title').textContent = 'تصديق المستندات';
                document.getElementById('attestation-description').textContent = 'خدمات تصديق احترافية للشهادات التعليمية والشخصية.';
                document.getElementById('attestation-learn-more').textContent = 'معرفة المزيد →';
                
                document.getElementById('pro-title').textContent = 'خدمات PRO';
                document.getElementById('pro-description').textContent = 'خدمات PRO شاملة لجميع المستندات الحكومية ذات الصلة.';
                document.getElementById('pro-learn-more').textContent = 'معرفة المزيد →';
                
                // Update chat section
                document.getElementById('chat-subtitle').textContent = 'المساعد الذكي';
                document.getElementById('chat-title').textContent = 'احصل على إجابات فورية لأسئلتك حول مستندات الإمارات';
                document.getElementById('chat-description').textContent = 'يمكن لمساعدنا المدعوم بالذكاء الاصطناعي مساعدتك في متطلبات التأشيرة وإجراءات تصديق المستندات واستفسارات إعداد الأعمال والمزيد.';
                document.getElementById('chat-input').placeholder = 'اكتب سؤالك هنا...';
                document.getElementById('chat-disclaimer').textContent = 'هذا مساعد ذكي محاكى. تستند الردود إلى المعرفة المحددة مسبقًا. للاستفسارات المعقدة ، يرجى الاتصال بفريق الدعم لدينا.';
                
                // Update upload section
                document.getElementById('upload-subtitle').textContent = 'رفع المستندات';
                document.getElementById('upload-title').textContent = 'قم بتحميل مستنداتك بشكل آمن';
                document.getElementById('upload-description').textContent = 'قم بتحميل مستنداتك للمعالجة أو التصديق أو طلبات التأشيرة. يضمن نظامنا الأمان الكامل والسرية.';
                document.getElementById('document-type-label').textContent = 'نوع المستند';
                document.getElementById('passport-option').textContent = 'جواز السفر';
                document.getElementById('visa-option').textContent = 'تأشيرة';
                document.getElementById('educational-option').textContent = 'شهادة تعليمية';
                document.getElementById('marriage-option').textContent = 'شهادة زواج';
                document.getElementById('birth-option').textContent = 'شهادة ميلاد';
                document.getElementById('commercial-option').textContent = 'مستند تجاري';
                document.getElementById('other-option').textContent = 'أخرى';
                document.getElementById('purpose-label').textContent = 'غرض التقديم';
                document.getElementById('attestation-purpose').textContent = 'تصديق';
                document.getElementById('visa-application-purpose').textContent = 'طلب تأشيرة';
                document.getElementById('business-setup-purpose').textContent = 'إعداد الأعمال';
                document.getElementById('legal-purpose').textContent = 'عملية قانونية';
                document.getElementById('other-purpose').textContent = 'أخرى';
                document.getElementById('upload-label').textContent = 'تحميل المستندات';
                document.getElementById('upload-instruction').textContent = 'تحميل ملف';
                document.getElementById('drag-drop-text').textContent = 'أو اسحب وأسقط';
                document.getElementById('file-requirements').textContent = 'PNG ، JPG ، PDF حتى 10 ميجابايت';
                document.getElementById('notes-label').textContent = 'ملاحظات إضافية';
                document.getElementById('additional-notes').placeholder = 'أي تعليمات خاصة...';
                document.getElementById('terms-label').innerHTML = 'أوافق على <a href="#" class="text-indigo-600 hover:text-indigo-500">الشروط والأحكام</a> و <a href="#" class="text-indigo-600 hover:text-indigo-500">سياسة الخصوصية</a>';
                document.getElementById('submit-documents-btn').textContent = 'إرسال المستندات';
                
                // Update footer
                document.getElementById('footer-services-title').textContent = 'الخدمات';
                document.getElementById('footer-visa-link').textContent = 'معالجة التأشيرة';
                document.getElementById('footer-business-link').textContent = 'إعداد الأعمال';
                document.getElementById('footer-attestation-link').textContent = 'تصديق المستندات';
                document.getElementById('footer-pro-link').textContent = 'خدمات PRO';
                document.getElementById('footer-company-title').textContent = 'الشركة';
                document.getElementById('footer-about-link').textContent = 'معلومات عنا';
                document.getElementById('footer-blog-link').textContent = 'مدونة';
                document.getElementById('footer-careers-link').textContent = 'وظائف';
                document.getElementById('footer-contact-link').textContent = 'اتصل بنا';
                document.getElementById('footer-legal-title').textContent = 'قانوني';
                document.getElementById('footer-privacy-link').textContent = 'خصوصية';
                document.getElementById('footer-terms-link').textContent = 'شروط';
                document.getElementById('footer-cookie-link').textContent = 'سياسة ملفات تعريف الارتباط';
                document.getElementById('footer-contact-title').textContent = 'اتصل بنا';
                document.getElementById('footer-address').textContent = 'دبي ، الإمارات العربية المتحدة';
                document.getElementById('footer-phone').textContent = '+971 4 123 4567';
                document.getElementById('footer-email').textContent = 'info@uaedocs.com';
                document.getElementById('copyright').textContent = '© 2023 خدمات مستندات الإمارات. كل الحقوق محفوظة.';
                
                // Update modal
                document.getElementById('modal-title').textContent = 'تسجيل الدخول / تسجيل';
                document.getElementById('email').placeholder = 'عنوان البريد الإلكتروني';
                document.getElementById('password').placeholder = 'كلمة المرور';
                document.getElementById('confirm-password').placeholder = 'تأكيد كلمة المرور';
                document.getElementById('remember-me').nextElementSibling.textContent = 'تذكرني';
                document.getElementById('auth-submit-btn').textContent = 'تسجيل الدخول';
                document.getElementById('toggle-auth-mode-btn').textContent = 'تسجيل بدلاً من ذلك';
                document.getElementById('close-modal-btn').textContent = 'إلغاء';
            } else {
                // Reset to English
                homeLink.textContent = 'Home';
                servicesLink.textContent = 'Services';
                chatLink.textContent = 'AI Assistant';
                uploadLink.textContent = 'Upload Documents';
                loginBtn.textContent = 'Login / Register';
                
                // Reset home section
                document.getElementById('home-subtitle').textContent = 'UAE Document Services';
                document.getElementById('home-title').textContent = 'Streamlined Document Processing in the UAE';
                document.getElementById('home-description').textContent = 'Our AI-powered platform simplifies visa processing, business setup, document attestation, and more. Get expert assistance for all your UAE documentation needs.';
                
                // Reset service cards
                document.getElementById('visa-title').textContent = 'Visa Processing';
                document.getElementById('visa-description').textContent = 'Fast and reliable UAE visa processing for all nationalities and visa types.';
                document.getElementById('visa-learn-more').textContent = 'Learn more →';
                
                document.getElementById('business-title').textContent = 'Business Setup';
                document.getElementById('business-description').textContent = 'Complete assistance for company formation in UAE free zones and mainland.';
                document.getElementById('business-learn-more').textContent = 'Learn more →';
                
                document.getElementById('attestation-title').textContent = 'Document Attestation';
                document.getElementById('attestation-description').textContent = 'Professional attestation services for educational and personal documents.';
                document.getElementById('attestation-learn-more').textContent = 'Learn more →';
                
                document.getElementById('pro-title').textContent = 'PRO Services';
                document.getElementById('pro-description').textContent = 'Comprehensive PRO services for all government-related documentation.';
                document.getElementById('pro-learn-more').textContent = 'Learn more →';
                
                // Reset chat section
                document.getElementById('chat-subtitle').textContent = 'AI Assistant';
                document.getElementById('chat-title').textContent = 'Get Instant Answers to Your UAE Document Questions';
                document.getElementById('chat-description').textContent = 'Our AI-powered assistant can help you with visa requirements, document attestation procedures, business setup queries, and more.';
                document.getElementById('chat-input').placeholder = 'Type your question here...';
                document.getElementById('chat-disclaimer').textContent = 'This is a simulated AI assistant. Responses are based on predefined knowledge. For complex queries, please contact our support team.';
                
                // Reset upload section
                document.getElementById('upload-subtitle').textContent = 'Document Upload';
                document.getElementById('upload-title').textContent = 'Securely Upload Your Documents';
                document.getElementById('upload-description').textContent = 'Upload your documents for processing, attestation, or visa applications. Our system ensures complete security and confidentiality.';
                document.getElementById('document-type-label').textContent = 'Document Type';
                document.getElementById('passport-option').textContent = 'Passport';
                document.getElementById('visa-option').textContent = 'Visa';
                document.getElementById('educational-option').textContent = 'Educational Certificate';
                document.getElementById('marriage-option').textContent = 'Marriage Certificate';
                document.getElementById('birth-option').textContent = 'Birth Certificate';
                document.getElementById('commercial-option').textContent = 'Commercial Document';
                document.getElementById('other-option').textContent = 'Other';
                document.getElementById('purpose-label').textContent = 'Purpose of Submission';
                document.getElementById('attestation-purpose').textContent = 'Attestation';
                document.getElementById('visa-application-purpose').textContent = 'Visa Application';
                document.getElementById('business-setup-purpose').textContent = 'Business Setup';
                document.getElementById('legal-purpose').textContent = 'Legal Process';
                document.getElementById('other-purpose').textContent = 'Other';
                document.getElementById('upload-label').textContent = 'Upload Documents';
                document.getElementById('upload-instruction').textContent = 'Upload File';
                document.getElementById('drag-drop-text').textContent = 'or drag and drop';
                document.getElementById('file-requirements').textContent = 'PNG, JPG'
                document.getElementById('notes-label').textContent = 'Additional Notes';
                document.getElementById('additional-notes').placeholder = 'Any special instructions...';
                document.getElementById('terms-label').innerHTML = 'I agree to the <a href="#" class="text-indigo-600 hover:text-indigo-500">Terms and Conditions</a> and <a href="#" class="text-indigo-600 hover:text-indigo-500">Privacy Policy</a>';
                document.getElementById('submit-documents-btn').textContent = 'Submit Documents';
                // Reset footer
                document.getElementById('footer-services-title').textContent = 'Services';
                document.getElementById('footer-visa-link').textContent = 'Visa Processing';
                document.getElementById('footer-business-link').textContent = 'Business Setup';
                document.getElementById('footer-attestation-link').textContent = 'Document Attestation';
                document.getElementById('footer-pro-link').textContent = 'PRO Services';
                document.getElementById('footer-company-title').textContent = 'Company';
                document.getElementById('footer-about-link').textContent = 'About Us';
                document.getElementById('footer-blog-link').textContent = 'Blog';
                document.getElementById('footer-careers-link').textContent = 'Careers';
                document.getElementById('footer-contact-link').textContent = 'Contact Us';
            }
            // ...existing code...

// Star rating logic
const stars = document.querySelectorAll('#star-rating .star');
const ratingValue = document.getElementById('rating-value');
let selectedRating = 0;

stars.forEach(star => {
    star.addEventListener('mouseenter', function() {
        highlightStars(this.dataset.value);
    });
    star.addEventListener('mouseleave', function() {
        highlightStars(selectedRating);
    });
    star.addEventListener('click', function() {
        selectedRating = this.dataset.value;
        highlightStars(selectedRating);
        ratingValue.textContent = `${selectedRating} / 5`;
    });
});

function highlightStars(rating) {
    stars.forEach(star => {
        if (star.dataset.value <= rating) {
            star.classList.remove('text-gray-300');
            star.classList.add('text-yellow-400');
        } else {
            star.classList.remove('text-yellow-400');
            star.classList.add('text-gray-300');
        }
    });
}

// Review submit logic
const submitReviewBtn = document.getElementById('submit-review-btn');
const reviewText = document.getElementById('review-text');
const reviewMessage = document.getElementById('review-message');

submitReviewBtn.addEventListener('click', function() {
    if (selectedRating > 0 && reviewText.value.trim() !== "") {
        // Here you can send the review to your backend if needed
        reviewMessage.classList.remove('hidden');
        reviewText.value = "";
        setTimeout(() => {
            reviewMessage.classList.add('hidden');
        }, 2000);
    } else {
        reviewMessage.textContent = "Please select a rating and write a review.";
        reviewMessage.classList.remove('hidden');
        reviewMessage.classList.remove('text-green-600');
        reviewMessage.classList.add('text-red-600');
        setTimeout(() => {
            reviewMessage.classList.add('hidden');
            reviewMessage.classList.remove('text-red-600');
            reviewMessage.classList.add('text-green-600');
            reviewMessage.textContent = "Thank you for your feedback!";
        }, 2000);
    }
});

// ...existing code...
    }