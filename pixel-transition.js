(function () {

    const style = document.createElement('style');
    style.textContent = `
        .pixel-overlay {
            position: fixed;
            top: 0; left: 0;
            width: 100vw; height: 100vh;
            z-index: 99999;
            pointer-events: none;
            display: flex;
            flex-direction: row;
        }
        .pixel-col {
            display: flex;
            flex-direction: column;
            flex-shrink: 0;
        }
        .pixel-block {
            flex-shrink: 0;
            background: #000000;
            opacity: 0;
        }
    `;
    document.head.appendChild(style);

    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function buildGrid(startVisible) {
        const overlay = document.createElement('div');
        overlay.classList.add('pixel-overlay');
        document.body.appendChild(overlay);

        const cols      = 20;
        const blockSize = Math.ceil(window.innerWidth / cols);
        const rows      = Math.ceil(window.innerHeight / blockSize);

        const grid = []; // grid[c][r] = block element

        for (let c = 0; c < cols; c++) {
            const colEl = document.createElement('div');
            colEl.classList.add('pixel-col');
            colEl.style.width = blockSize + 'px';

            const colBlocks = [];
            for (let r = 0; r < rows; r++) {
                const block = document.createElement('div');
                block.classList.add('pixel-block');
                block.style.width  = blockSize + 'px';
                block.style.height = blockSize + 'px';
                if (startVisible) block.style.opacity = '1';
                colEl.appendChild(block);
                colBlocks.push(block);
            }

            overlay.appendChild(colEl);
            grid.push(colBlocks);
        }

        return { overlay, grid, cols, rows };
    }

    window.pixelEnter = function (callback) {
        const { grid, cols, rows } = buildGrid(false);
        const duration    = 1400;
        const colInterval = duration / cols;

        for (let c = 0; c < cols; c++) {
            const rowOrder = shuffle([...Array(rows).keys()]);
            rowOrder.forEach((r, i) => {
                const delay = c * colInterval + (i / rows) * colInterval;
                setTimeout(() => { grid[c][r].style.opacity = '1'; }, delay);
            });
        }

        setTimeout(callback, duration + 150);
    };

    window.pixelExit = function () {
        const { overlay, grid, cols, rows } = buildGrid(true);
        const duration    = 1400;
        const colInterval = duration / cols;

        requestAnimationFrame(() => {
            for (let c = 0; c < cols; c++) {
                const reversedC = cols - 1 - c; // right to left
                const rowOrder  = shuffle([...Array(rows).keys()]);
                rowOrder.forEach((r, i) => {
                    const delay = reversedC * colInterval + (i / rows) * colInterval;
                    setTimeout(() => { grid[c][r].style.opacity = '0'; }, delay);
                });
            }

            setTimeout(() => overlay.remove(), duration + 300);
        });
    };

})();
