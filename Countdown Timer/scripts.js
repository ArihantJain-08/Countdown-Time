document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('start-btn');
    const targetDateInput = document.getElementById('target-date');
    const targetTimeInput = document.getElementById('target-time');
    const daysDisplay = document.getElementById('days');
    const hoursDisplay = document.getElementById('hours');
    const minutesDisplay = document.getElementById('minutes');
    const secondsDisplay = document.getElementById('seconds');
    const messageDisplay = document.getElementById('message');
    
    let countdownInterval;
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    targetDateInput.setAttribute('min', today);
    
    startBtn.addEventListener('click', startCountdown);
    
    function startCountdown() {
        // Clear any existing countdown
        if (countdownInterval) {
            clearInterval(countdownInterval);
        }
        
        // Hide any previous message
        messageDisplay.classList.remove('show');
        
        // Get user input
        const targetDate = targetDateInput.value;
        const targetTime = targetTimeInput.value;
        
        // Validate input
        if (!targetDate || !targetTime) {
            showMessage('Please select both date and time');
            return;
        }
        
        // Combine date and time and create target date object
        const targetDateTime = new Date(`${targetDate}T${targetTime}`);
        
        // Start the countdown
        updateCountdown(targetDateTime);
        countdownInterval = setInterval(() => updateCountdown(targetDateTime), 1000);
    }
    
    function updateCountdown(targetDateTime) {
        const now = new Date();
        const timeRemaining = targetDateTime - now;
        
        // If countdown is finished
        if (timeRemaining <= 0) {
            clearInterval(countdownInterval);
            showMessage('Countdown finished!');
            resetDisplay();
            return;
        }
        
        // Calculate days, hours, minutes, seconds
        const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
        
        // Update display
        daysDisplay.textContent = formatTime(days);
        hoursDisplay.textContent = formatTime(hours);
        minutesDisplay.textContent = formatTime(minutes);
        secondsDisplay.textContent = formatTime(seconds);
    }
    
    function formatTime(time) {
        return time < 10 ? `0${time}` : time;
    }
    
    function resetDisplay() {
        daysDisplay.textContent = '00';
        hoursDisplay.textContent = '00';
        minutesDisplay.textContent = '00';
        secondsDisplay.textContent = '00';
    }
    
    function showMessage(msg) {
        messageDisplay.textContent = msg;
        messageDisplay.classList.add('show');
        
        // If it's the finished message, add some visual effect
        if (msg === 'Countdown finished!') {
            messageDisplay.style.color = '#2ecc71';
            document.querySelector('.container').classList.add('finished');
            
            // Flash animation
            setTimeout(() => {
                document.querySelector('.container').classList.remove('finished');
                setTimeout(() => {
                    document.querySelector('.container').classList.add('finished');
                }, 100);
            }, 100);
        } else {
            messageDisplay.style.color = '#e74c3c';
        }
    }
});