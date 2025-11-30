const button = document.getElementById('surpriseButton');
const mainScreen = document.getElementById('mainScreen');
const loadingScreen = document.getElementById('loadingScreen');
const imageScreen = document.getElementById('imageScreen');

const DELAY_TIME = 10000; // 10 seconds in milliseconds (10 * 1000)

button.addEventListener('click', function() {
    
    // Step 1: Main screen ko chhupa do
    mainScreen.classList.add('hidden');
    
    // Step 2: Loading screen ko dikhao
    loadingScreen.classList.remove('hidden');

    // Step 3: 10 second ka intezar (delay) karo
    setTimeout(function() {
        
        // 10 seconds baad:
        
        // Step 4: Loading screen ko chhupa do
        loadingScreen.classList.add('hidden');
        
        // Step 5: Gorilla ki full screen image ko dikhao
        imageScreen.classList.remove('hidden');
        
    }, DELAY_TIME); 
});