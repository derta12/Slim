document.addEventListener('DOMContentLoaded', () => {
    const statusIndicator = document.getElementById('status-indicator');
    const powerBtn = document.getElementById('power-btn');
    const startBtn = document.getElementById('start-btn');
    const stopBtn = document.getElementById('stop-btn');
    const speedSlider = document.getElementById('speed-slider');
    const speedValue = document.getElementById('speed-value');
    const waterPumpBtn = document.getElementById('water-pump-btn');
    const emergencyStopBtn = document.getElementById('emergency-stop-btn');

    let isPowerOn = false;
    let isRunning = false;
    let isWaterPumpOn = false;

    function updateStatus(text, className) {
        statusIndicator.textContent = text;
        statusIndicator.className = ''; // Reset classes
        statusIndicator.classList.add(className);
    }

    function updateControls() {
        startBtn.disabled = !isPowerOn || isRunning;
        stopBtn.disabled = !isPowerOn || !isRunning;
        speedSlider.disabled = !isPowerOn;
        waterPumpBtn.disabled = !isPowerOn;
    }

    powerBtn.addEventListener('click', () => {
        isPowerOn = !isPowerOn;
        if (isPowerOn) {
            updateStatus('Beklemede', 'status-on');
            powerBtn.classList.add('active');
        } else {
            isRunning = false;
            isWaterPumpOn = false;
            updateStatus('Kapalı', 'status-off');
            powerBtn.classList.remove('active');
            waterPumpBtn.classList.remove('active');
        }
        updateControls();
    });

    startBtn.addEventListener('click', () => {
        if (isPowerOn && !isRunning) {
            isRunning = true;
            updateStatus('Çalışıyor', 'status-running');
            updateControls();
        }
    });

    stopBtn.addEventListener('click', () => {
        if (isPowerOn && isRunning) {
            isRunning = false;
            updateStatus('Durduruldu', 'status-on');
            updateControls();
        }
    });

    speedSlider.addEventListener('input', () => {
        speedValue.textContent = `${speedSlider.value}%`;
    });

    waterPumpBtn.addEventListener('click', () => {
        if (isPowerOn) {
            isWaterPumpOn = !isWaterPumpOn;
            waterPumpBtn.classList.toggle('active');
        }
    });

    emergencyStopBtn.addEventListener('click', () => {
        isPowerOn = false;
        isRunning = false;
        isWaterPumpOn = false;
        updateStatus('ACİL DURUM!', 'status-error');
        powerBtn.classList.remove('active');
        waterPumpBtn.classList.remove('active');
        updateControls();
        // Disable all controls except power button after emergency stop
        startBtn.disabled = true;
        stopBtn.disabled = true;
        speedSlider.disabled = true;
        waterPumpBtn.disabled = true;
    });

    // Initial state
    updateControls();
    updateStatus('Kapalı', 'status-off');
});
