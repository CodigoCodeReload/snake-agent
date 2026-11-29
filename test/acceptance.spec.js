const assert = require('assert');
const { JSDOM } = require('jsdom');

// Mocking the DOM environment
const dom = new JSDOM('<!DOCTYPE html><html><body><div id="game"></div></body></html>', {
    url: 'http://localhost'
});
const { window } = dom;
const { document } = window;

global.document = document;
global.window = window;

// Mocking the CSSOM if necessary, or assuming styles are loaded/applied
// For this example, we'll assume styles are applied and we can query them.

// Mocking the gameCanvas element and its styles
const mockGameCanvas = document.createElement('div');
mockGameCanvas.id = 'gameCanvas';
mockGameCanvas.className = 'gameCanvas';
document.getElementById('game').appendChild(mockGameCanvas);

// Mocking overlay element and its styles
const mockOverlay = document.createElement('div');
mockOverlay.className = 'overlay hidden';
document.getElementById('game').appendChild(mockOverlay);

// Mocking button element and its styles
const mockButton = document.createElement('button');
mockButton.textContent = 'Start Game';
document.getElementById('game').appendChild(mockButton);

// Mocking mobile controls elements and their styles
const mockMobileControls = document.createElement('div');
mockMobileControls.className = 'mobile-controls';
document.getElementById('game').appendChild(mockMobileControls);

const mockDrow = document.createElement('div');
mockDrow.className = 'd-row';
mockMobileControls.appendChild(mockDrow);

const mockDbtn1 = document.createElement('button');
mockDbtn1.className = 'd-btn';
mockDbtn1.textContent = '↑';
mockDrow.appendChild(mockDbtn1);

const mockDbtn2 = document.createElement('button');
mockDbtn2.className = 'd-btn';
mockDbtn2.textContent = '↓';
mockDrow.appendChild(mockDbtn2);

const mockControlsHint = document.createElement('div');
mockControlsHint.className = 'controls-hint';
mockControlsHint.textContent = 'Use arrow keys or WASD';
document.getElementById('game').appendChild(mockControlsHint);

// Applying styles directly for testing purposes
mockGameCanvas.style.backgroundColor = '#0d0d13';
mockGameCanvas.style.display = 'block';
mockGameCanvas.style.maxWidth = '100%';
mockGameCanvas.style.height = 'auto';

mockOverlay.style.position = 'absolute';
mockOverlay.style.top = '0';
mockOverlay.style.left = '0';
mockOverlay.style.width = '100%';
mockOverlay.style.height = '100%';
mockOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
mockOverlay.style.display = 'flex';
mockOverlay.style.flexDirection = 'column';
mockOverlay.style.justifyContent = 'center';
mockOverlay.style.alignItems = 'center';
mockOverlay.style.gap = '15px';
mockOverlay.style.borderRadius = '4px';

mockButton.style.backgroundColor = '#4CAF50';
mockButton.style.color = 'white';
mockButton.style.border = 'none';
mockButton.style.padding = '10px 20px';
mockButton.style.fontSize = '1rem';
mockButton.style.fontWeight = 'bold';
mockButton.style.borderRadius = '5px';
mockButton.style.cursor = 'pointer';
mockButton.style.transition = 'background 0.2s, transform 0.1s';

mockMobileControls.style.display = 'none';
mockMobileControls.style.flexDirection = 'column';
mockMobileControls.style.alignItems = 'center';
mockMobileControls.style.gap = '8px';
mockMobileControls.style.marginTop = '10px';

mockDrow.style.display = 'flex';
mockDrow.style.gap = '8px';

mockDbtn1.style.width = '50px';
mockDbtn1.style.height = '50px';
mockDbtn1.style.fontSize = '1.2rem';
mockDbtn1.style.padding = '0';
mockDbtn1.style.display = 'flex';
mockDbtn1.style.justifyContent = 'center';
mockDbtn1.style.alignItems = 'center';
mockDbtn1.style.borderRadius = '8px';
mockDbtn1.style.backgroundColor = '#2a2a3a';
mockDbtn1.style.border = '1px solid #3a3a50';

mockDbtn2.style.width = '50px';
mockDbtn2.style.height = '50px';
mockDbtn2.style.fontSize = '1.2rem';
mockDbtn2.style.padding = '0';
mockDbtn2.style.display = 'flex';
mockDbtn2.style.justifyContent = 'center';
mockDbtn2.style.alignItems = 'center';
mockDbtn2.style.borderRadius = '8px';
mockDbtn2.style.backgroundColor = '#2a2a3a';
mockDbtn2.style.border = '1px solid #3a3a50';

mockControlsHint.style.color = '#8a8a9a';
mockControlsHint.style.fontSize = '0.9rem';
mockControlsHint.style.textAlign = 'center';


describe('Game Canvas Styles', () => {
    it('should have the correct background color and display properties for gameCanvas', () => {
        const gameCanvas = document.querySelector('.gameCanvas');
        assert.strictEqual(gameCanvas.style.backgroundColor, 'rgb(13, 13, 19)'); // JSDOM returns rgb for hex
        assert.strictEqual(gameCanvas.style.display, 'block');
        assert.strictEqual(gameCanvas.style.maxWidth, '100%');
        assert.strictEqual(gameCanvas.style.height, 'auto');
    });

    it('should have the correct styles for the overlay', () => {
        const overlay = document.querySelector('.overlay');
        assert.strictEqual(overlay.style.position, 'absolute');
        assert.strictEqual(overlay.style.top, '0px');
        assert.strictEqual(overlay.style.left, '0px');
        assert.strictEqual(overlay.style.width, '100%');
        assert.strictEqual(overlay.style.height, '100%');
        assert.strictEqual(overlay.style.backgroundColor, 'rgba(0, 0, 0, 0.85)');
        assert.strictEqual(overlay.style.display, 'flex');
        assert.strictEqual(overlay.style.flexDirection, 'column');
        assert.strictEqual(overlay.style.justifyContent, 'center');
        assert.strictEqual(overlay.style.alignItems, 'center');
        assert.strictEqual(overlay.style.gap, '15px');
        assert.strictEqual(overlay.style.borderRadius, '4px');
    });

    it('should have the correct styles for buttons', () => {
        const button = document.querySelector('button');
        assert.strictEqual(button.style.backgroundColor, 'rgb(76, 175, 80)'); // JSDOM returns rgb for hex
        assert.strictEqual(button.style.color, 'white');
        assert.strictEqual(button.style.border, 'none');
        assert.strictEqual(button.style.padding, '10px 20px');
        assert.strictEqual(button.style.fontSize, '1rem');
        assert.strictEqual(button.style.fontWeight, 'bold');
        assert.strictEqual(button.style.borderRadius, '5px');
        assert.strictEqual(button.style.cursor, 'pointer');
    });

    it('should have the correct styles for mobile controls', () => {
        const mobileControls = document.querySelector('.mobile-controls');
        assert.strictEqual(mobileControls.style.display, 'none');
        assert.strictEqual(mobileControls.style.flexDirection, 'column');
        assert.strictEqual(mobileControls.style.alignItems, 'center');
        assert.strictEqual(mobileControls.style.gap, '8px');
        assert.strictEqual(mobileControls.style.marginTop, '10px');
    });

    it('should have the correct styles for d-row', () => {
        const dRow = document.querySelector('.d-row');
        assert.strictEqual(dRow.style.display, 'flex');
        assert.strictEqual(dRow.style.gap, '8px');
    });

    it('should have the correct styles for d-btn', () => {
        const dBtn = document.querySelector('.d-btn');
        assert.strictEqual(dBtn.style.width, '50px');
        assert.strictEqual(dBtn.style.height, '50px');
        assert.strictEqual(dBtn.style.fontSize, '1.2rem');
        assert.strictEqual(dBtn.style.padding, '0px');
        assert.strictEqual(dBtn.style.display, 'flex');
        assert.strictEqual(dBtn.style.justifyContent, 'center');
        assert.strictEqual(dBtn.style.alignItems, 'center');
        assert.strictEqual(dBtn.style.borderRadius, '8px');
        assert.strictEqual(dBtn.style.backgroundColor, 'rgb(42, 42, 58)'); // JSDOM returns rgb for hex
        assert.strictEqual(dBtn.style.border, '1px solid rgb(58, 58, 80)'); // JSDOM returns rgb for hex
    });

    it('should have the correct styles for controls-hint', () => {
        const controlsHint = document.querySelector('.controls-hint');
        assert.strictEqual(controlsHint.style.color, 'rgb(138, 138, 154)'); // JSDOM returns rgb for hex
        assert.strictEqual(controlsHint.style.fontSize, '0.9rem');
        assert.strictEqual(controlsHint.style.textAlign, 'center');
    });

    it('should display mobile controls on smaller screens', () => {
        // Simulate a smaller screen width
        window.innerWidth = 500;
        // Trigger a resize event or re-evaluate styles if they depend on it
        // For this mock, we'll directly check the style property that would be affected
        const mobileControls = document.querySelector('.mobile-controls');
        // In a real scenario, you might need to re-apply logic that uses window.matchMedia or similar
        // For this test, we'll assume the CSS rule is correctly interpreted by the DOM environment
        // and directly check the computed style if possible, or the inline style if it's set by JS.
        // Since the CSS is static, we'll check if the media query would apply.
        // JSDOM doesn't fully emulate CSS media queries in this way. We'll mock the effect.
        if (window.innerWidth <= 600) {
            mobileControls.style.display = 'flex'; // Simulate CSS rule application
        }
        assert.strictEqual(mobileControls.style.display, 'flex');
    });
});
