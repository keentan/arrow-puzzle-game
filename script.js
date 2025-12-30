/**
 * Arrow Game - Enhanced Edition
 * Refactored for Density, Complexity, and Performance
 * @version 2.0.0
 */

// ==========================================
// 1. CONFIGURATION & CONSTANTS
// ==========================================
const CONFIG = {
    GRID_SIZE: 40,
    ANIMATION_SPEED: 0.4, // Seconds
    DENSITY_FILL_RATE: 0.95, // 95% of internal holes filled
    COLORS: 6
};

const SYMBOLS = {
    UP: '^',
    DOWN: 'v',
    LEFT: '<',
    RIGHT: '>',
    WALL: '#',
    EMPTY: '.'
};

const DIRECTION_MAP = {
    '^': 'U', 'v': 'D', '<': 'L', '>': 'R'
};

const ARROW_CHARS = {
    'U': '↑', 'D': '↓', 'L': '←', 'R': '→'
};

// ==========================================
// 2. LEVEL DATA
// ==========================================
// Enhanced layouts with Walls (#) and potential for Rotators
const rawLevels = [
    {
        name: "The Bird",
        layout: [
            "..........^....",
            ".......^..^....",
            "......^<.^^<...",
            "....^^<^^^<....", 
            "..<<<<<<<<<....", 
            ".<vvvvvvvv.....", 
            "vv..vv.........", 
            "..............."
        ]
    },
    {
        name: "The Flower",
        layout: [
            "........^........",
            "......^.^.^......",
            "....^.^^.^^.^....",
            "...^.^^^.^^^.^...",
            "..<.<<<>.>>>.>..", 
            "...v.vvv.vvv.v...",
            ".....v.v.v.v.....",
            ".......v.v.......",
            ".......v.v.......",
            "......<.>.<.>......", 
            ".......v.v......."
        ]
    },
    {
        name: "The Fish",
        layout: [
            "................",
            ".......^^^......",
            ".....^^^..^.....",
            "...<<<<....>....", 
            "..<<.<.....>....",
            ".<.........>....",
            "..<<.<.....>....",
            "...<<<<....>....",
            ".....vvv..v.....",
            ".......vvv......",
            "................"
        ]
    },
    {
        name: "The Heart", 
        layout: [
            "...^.....^...",
            "..^.^...^.^..",
            ".^.^.^.^.^.^.",
            "<...v.v.v...>",
            ".<...v.v...>.",
            "..v...v...v..",
            "...v..v..v...",
            "....v.v.v....",
            ".....v.v.....",
            "......v......"
        ]
    },
    {
        name: "The Butterfly",
        layout: [
            "...............",
            "....^.....^....",
            "...^.^...^.^...",
            "..^.^.^.^.^.^..",
            ".<.....>. <.....>.", 
            "<.......> <.......>",
            "..v.v.v...v.v.v..",
            "...v.v.....v.v...",
            "....v.......v....",
            "................."
        ]
    },
    {
        name: "The Pine Tree",
        layout: [
            ".......^.......",
            "......^.^......",
            ".....^.^.^.....",
            "....^.^.^.^....",
            "...^.^...^.^...",
            "..^.^.....^.^..",
            ".<...........>.", 
            ".....v.v.v.....", 
            ".....v.v.v.....",
            ".....v.v.v....."
        ]
    },
    {
        name: "The House",
        layout: [
            ".......^.......",
            ".....^.^.^.....",
            "...^.^.^.^.^...", 
            "..^.........^..",
            ".<...........>.",
            ".v...<...>. .v.", 
            ".v...v...v...v.",
            ".v...v...v...v.",
            ".vvvvvvvvvvvvv."  
        ]
    },
    {
        name: "The Sailboat",
        layout: [
            ".......^.......",
            "......<^.......", 
            ".....<.>^.......",
            "....<..>^.......",
            "...<...>^.......",
            "..<<<<<^.......",
            ".......^.......", 
            ".vvvvvvvvvvvv.",  
            "..vvvvvvvvvv..."
        ] 
    },
    {
        name: "The Umbrella",
        layout: [
            ".....^^^^^^^.....",
            "....<.......>....",
            "...<.........>...", 
            "..<...........>..",
            "......v.v.v......", 
            ".......v.v.......",
            ".......v.v.......",
            "......<.........."  
        ]
    },
    {
        name: "The Key",
        layout: [
            "...^.^...",
            "..^.^.^..",
            ".<.....>.",
            "..v.v.v..", 
            "...v.v...", 
            "...v.v...",
            "...v.v...",
            "..<.>.<.>..", 
            "...v.v..."
        ]
    },
    {
        name: "The Star",
        layout: [
            ".......^.......",
            "......^.^......",
            ".....^...^.....",
            ".<...........>.", 
            "..<.........>..",
            "...<.......>...",
            "....v.....v....", 
            "...v.......v...",
            "..v.........v.."
        ]
    },
    {
        name: "The Cat",
        layout: [
            ".^...........^.", 
            "^.^.........^.^",
            "<.............>", 
            ".v...........v.",
            "..v.........v..",
            "...v.......v...", 
            "....v.....v....",
            ".....v...v....."
        ]
    },
    {
        name: "The Rabbit",
        layout: [
            "...^.......^...", 
            "...^.......^...",
            "...^.......^...",
            "..<.>.....<.>..", 
            ".<...........>.",
            "<.............>",
            ".v...........v.",
            "..vvvvvvvvvvv.."
        ]
    },
    {
        name: "The Apple",
        layout: [
            ".......^.", 
            "......^..",
            "...^...v.",
            "..^.....v.",
            ".<.......>.",
            "<.........>",
            ".v.......v.",
            "..v.....v..",
            "...v...v...",
            "....v.v...."
        ]
    },
    {
        name: "The Cloud",
        layout: [
            ".....^^^^^.....",
            "...^.......^...",
            "..^.........^..",
            ".<...........>.",
            "<.............>",
            ".v...........v.",
            "..vvvvvvvvvvv.."
        ]
    },
    {
        name: "The Sun",
        layout: [
            "......^......",
            "....^.^.^....",
            "...^..^..^...",
            "..<. <.^.>.>..", 
            ".<....^....>.",
            "..<. <.^.>.>..",
            "...v..^.v...",
            "....v.^.v....",
            "......v......"
        ]
    },
    {
        name: "The Anchor",
        layout: [
            "......^......",
            "......^......",
            "...^..^..^...", 
            "..^...^...^..",
            ".<....^....>.",
            "......^......",
            "......^......", 
            ".v....^....v.", 
            "..v...^...v..",
            "...vv.vv.vv..."
        ]
    },
    {
        name: "The Sword",
        layout: [
            "......^......", 
            "......^......",
            "......^......",
            "......^......",
            "......^......",
            "......^......",
            "....<.v.>....", 
            "......v......", 
            "......v......",
            "......v......"  
        ]
    },
    {
        name: "The Mug",
        layout: [
            ".<.........>....",
            ".<.........>....",
            ".<.........>...^", 
            ".<.........>..^.",
            "..v.......v..^.",
            "...vvvvvvv...v.", 
            "............<..", 
            "..............."
        ]
    },
    {
        name: "The Big Arrow",
        layout: [
            "...........^",
            "..........^.",
            ".........^..",
            "........^...",
            "<<<<<<<^....", 
            "........v...",
            ".........v..",
            "..........v.",
            "...........v"
        ]
    },
    {
        name: "The Diamond",
        layout: [
            ".....^.....",
            "....^.^....",
            "...^...^...",
            "..^.....^..",
            ".<.......>.",
            "..v.....v..",
            "...v...v...",
            "....v.v....",
            ".....v....."
        ]
    },
    {
        name: "The Spade",
        layout: [
            "......^......",
            ".....^.^.....",
            "....^...^....",
            "...^.....^...",
            "..<.......>..",
            ".<.........>.",
            "..v.......v..",
            "...v..v..v...",
            "......v......", 
            ".....vvv....."
        ]
    },
    {
        name: "The Music Note",
        layout: [
            ".....^....",
            ".....^....",
            ".....^....",
            ".....^....",
            "....<^....", 
            "...<.>....", 
            "..<...>...",
            ".<.....>..",
            "..vvvvv..."
        ]
    },
    {
        name: "The Glasses",
        layout: [
            ".<.....>. .<.....>.",
            "v.......v v.......v",
            "v.......v^v.......v", 
            ".v.....v. .v.....v."
        ]
    },
    {
        name: "The Rocket",
        layout: [
            ".......^.......",
            "......^.^......",
            ".....^.^.^.....",
            "....^..^..^....",
            "...^...^...^...",
            "..^....^....^..",
            "..^....^....^..",
            ".<.....^.....>.",
            ".<...........>.",
            ".v.....v.....v.", 
            ".......v......."
        ]
    },
    {
        name: "The Crown",
        layout: [
            "..^.......^.......^..",
            ".^.^.....^.^.....^.^.",
            "^...^...^...^...^...^",
            "^....^.^.....^.^....^",
            "^.....v.......v.....^",
            "^...................^",
            ".<.................>.",
            "..vvvvvvvvvvvvvvvvv.."
        ]
    },
    {
        name: "The Spider",
        layout: [
            "<^...^.....^...^>",
            ".^...^.....^...^.",
            "..^..^.....^..^..",
            "...<<<<...>>>>...", 
            "...<.........>...",
            "...<<<<...>>>>...",
            "..v..v.....v..v..",
            ".v...v.....v...v.",
            "<v...v.....v...v>"
        ]
    },
    {
        name: "The Snowflake",
        layout: [
            ".......^.......",
            ".....^.^.^.....",
            "...^..^.^..^...",
            "..^.<.^.^.>.^..",
            ".<...<.>...<...",
            "..v.<.v.v.>.v..",
            "...v..v.v..v...",
            ".....v.v.v.....",
            ".......v......."
        ]
    },
    {
        name: "The Crab",
        layout: [
            "..^.............^..", 
            ".<.>...........<.>.",
            "..v.............v..",
            "...<<<<.....>>>>...", 
            "..<.............>..",
            ".<...............>.",
            "<.................>",
            ".v.v.v.v...v.v.v.v." 
        ]
    },
    {
        name: "The Dragon",
        layout: [
            "................^",
            "..............^<.",
            ".............^...",
            ".......^...^<....",
            "......^.<.^......",
            ".....^...v.......",
            "....^...v........",
            "...^...v.........",
            "..^...v..........",
            ".^...v...........",
            "^...v............",
            ".vvv............."
        ]
    }
];

// ==========================================
// 3. CORE SYSTEMS
// ==========================================

/**
 * Handles persistence of game progress
 */
class SaveSystem {
    static getProgress() {
        const saved = localStorage.getItem('arrowGameProgress');
        return saved ? parseInt(saved, 10) : 0;
    }

    static saveProgress(index) {
        // Only update if advanced
        const current = this.getProgress();
        if (index > current) {
            localStorage.setItem('arrowGameProgress', index);
        }
    }
}

/**
 * Generates and enhances level data
 */
class LevelGenerator {
    /**
     * Parses the ASCII layout and enhances it with density and complexity
     * @param {string[]} layout 
     * @returns {Object[]} Array of entity objects
     */
    static generate(layout) {
        let grid = this.parseGrid(layout);
        grid = this.fillInternalVoids(grid); // Density Phase 1: Internal holes
        grid = this.fillConcavities(grid);   // Density Phase 2: Concavities & Edges
        // Complexity phase removed (no Rotators)
        return this.gridToEntities(grid);
    }

    static parseGrid(layout) {
        return layout.map(row => row.split(''));
    }

    static getShapeCenter(grid) {
        let sumX = 0, sumY = 0, count = 0;
        for(let y=0; y<grid.length; y++) {
            for(let x=0; x<grid[0].length; x++) {
                if (grid[y][x] !== SYMBOLS.EMPTY && grid[y][x] !== SYMBOLS.WALL) {
                    sumX += x;
                    sumY += y;
                    count++;
                }
            }
        }
        if (count === 0) return {x: grid[0].length/2, y: grid.length/2};
        return {x: sumX/count, y: sumY/count};
    }

    static getRadialDirection(x, y, centerX, centerY) {
        const dx = x - centerX;
        const dy = y - centerY;
        
        // Point away from center (Radial Explosion)
        if (Math.abs(dx) > Math.abs(dy)) {
            return dx > 0 ? SYMBOLS.RIGHT : SYMBOLS.LEFT;
        } else {
            return dy > 0 ? SYMBOLS.DOWN : SYMBOLS.UP;
        }
    }

    // "Density": Fills internal holes with smart directional arrows
    static fillInternalVoids(grid) {
        const height = grid.length;
        const width = grid[0].length;
        const visited = Array(height).fill().map(() => Array(width).fill(false));
        
        // Flood fill from outside to mark "external" space
        const queue = [];
        // Add border cells
        for(let y=0; y<height; y++) {
            queue.push([0, y]);
            queue.push([width-1, y]);
        }
        for(let x=0; x<width; x++) {
            queue.push([x, 0]);
            queue.push([x, height-1]);
        }

        while(queue.length > 0) {
            const [x, y] = queue.shift();
            if (x < 0 || x >= width || y < 0 || y >= height) continue;
            if (visited[y][x]) continue;
            
            if (grid[y][x] === SYMBOLS.EMPTY) {
                visited[y][x] = true;
                queue.push([x+1, y], [x-1, y], [x, y+1], [x, y-1]);
            }
        }

        const center = this.getShapeCenter(grid);

        // Fill internal voids
        for(let y=1; y<height-1; y++) {
            for(let x=1; x<width-1; x++) {
                if (grid[y][x] === SYMBOLS.EMPTY && !visited[y][x]) {
                    if (Math.random() < CONFIG.DENSITY_FILL_RATE) {
                        grid[y][x] = this.getRadialDirection(x, y, center.x, center.y);
                    }
                }
            }
        }
        return grid;
    }

    // "Density Phase 2": Fills nooks and crannies to thicken the shape
    static fillConcavities(grid) {
        const height = grid.length;
        const width = grid[0].length;
        // Copy grid to avoid reading own writes immediately (simultaneous update)
        // Actually, iterative update is fine, makes it clumpier.
        
        const center = this.getShapeCenter(grid);

        for(let y=1; y<height-1; y++) {
            for(let x=1; x<width-1; x++) {
                if (grid[y][x] === SYMBOLS.EMPTY) {
                    // Count non-empty neighbors (8-way)
                    let neighbors = 0;
                    for(let dy=-1; dy<=1; dy++) {
                        for(let dx=-1; dx<=1; dx++) {
                            if (dx===0 && dy===0) continue;
                            const nx = x+dx, ny = y+dy;
                            if (grid[ny][nx] !== SYMBOLS.EMPTY) {
                                neighbors++;
                            }
                        }
                    }

                    // If it has 3 or more neighbors, it's a "concavity" or "edge"
                    if (neighbors >= 3) {
                         if (Math.random() < 0.6) { // 60% chance to fill concavity
                            grid[y][x] = this.getRadialDirection(x, y, center.x, center.y);
                         }
                    }
                }
            }
        }
        return grid;
    }

    static gridToEntities(grid) {
        const entities = [];
        grid.forEach((row, y) => {
            row.forEach((char, x) => {
                if (char === SYMBOLS.EMPTY) return;

                const entity = {
                    id: `ent-${x}-${y}-${Math.random()}`,
                    x: x,
                    y: y,
                    type: ItemType.ARROW,
                    dir: null,
                    isWall: false,
                    colorClass: `color-${Math.floor(Math.random() * CONFIG.COLORS) + 1}`
                };

                if (char === SYMBOLS.WALL) {
                    entity.type = ItemType.WALL;
                    entity.isWall = true;
                } else if (DIRECTION_MAP[char]) {
                    entity.dir = DIRECTION_MAP[char];
                }

                entities.push(entity);
            });
        });
        return entities;
    }
}

// ==========================================
// 4. GAME ENGINE
// ==========================================

const ItemType = {
    EMPTY: 'empty',
    ARROW: 'arrow',
    WALL: 'wall'
};

class Game {
    constructor() {
        this.currentLevelIndex = 0;
        this.entities = [];
        this.isHintActive = false;
        
        // DOM Cache
        this.dom = {
            board: document.getElementById('game-board'),
            levelIndicator: document.getElementById('level-indicator'),
            overlay: document.getElementById('message-overlay'),
            title: document.getElementById('message-title'),
            menuOverlay: document.getElementById('level-menu-overlay'),
            levelGrid: document.getElementById('level-grid'),
            buttons: {
                restart: document.getElementById('restart-btn'),
                hint: document.getElementById('hint-btn'),
                menu: document.getElementById('menu-btn'),
                next: document.getElementById('next-level-btn'),
                return: document.getElementById('menu-return-btn'),
                closeMenu: document.getElementById('close-menu-btn')
            }
        };

        this.bindEvents();
    }

    bindEvents() {
        this.dom.buttons.restart.addEventListener('click', () => this.loadLevel(this.currentLevelIndex));
        this.dom.buttons.hint.addEventListener('click', () => this.toggleHint());
        this.dom.buttons.menu.addEventListener('click', () => this.openMenu());
        this.dom.buttons.next.addEventListener('click', () => this.nextLevel());
        this.dom.buttons.return.addEventListener('click', () => {
            this.dom.overlay.classList.add('hidden');
            this.openMenu();
        });
        this.dom.buttons.closeMenu.addEventListener('click', () => this.closeMenu());
        window.addEventListener('resize', () => this.render());
    }

    init() {
        this.currentLevelIndex = SaveSystem.getProgress();
        // Cap at max
        if (this.currentLevelIndex >= rawLevels.length) this.currentLevelIndex = 0;
        
        this.renderMenu();
        this.loadLevel(this.currentLevelIndex);
    }

    loadLevel(index) {
        this.currentLevelIndex = index;
        this.dom.board.innerHTML = '';
        this.isHintActive = false;
        this.dom.buttons.hint.classList.remove('active');
        this.dom.overlay.classList.add('hidden');

        const levelData = rawLevels[index];
        this.dom.levelIndicator.textContent = `Level ${index + 1}: ${levelData.name}`;

        // Procedural Generation & Enhancement
        this.entities = LevelGenerator.generate(levelData.layout);
        
        this.render();
    }

    render() {
        // Clear board logic only? No, full re-render for simplicity or positional update
        // We'll update positions.
        if (this.entities.length === 0) return;

        // Calculate centering
        const minX = Math.min(...this.entities.map(e => e.x));
        const maxX = Math.max(...this.entities.map(e => e.x));
        const minY = Math.min(...this.entities.map(e => e.y));
        const maxY = Math.max(...this.entities.map(e => e.y));
        
        const shapeWidth = (maxX - minX + 1) * CONFIG.GRID_SIZE;
        const shapeHeight = (maxY - minY + 1) * CONFIG.GRID_SIZE;
        
        const boardWidth = this.dom.board.clientWidth;
        const boardHeight = this.dom.board.clientHeight;
        
        const offsetX = (boardWidth - shapeWidth) / 2 - minX * CONFIG.GRID_SIZE;
        const offsetY = (boardHeight - shapeHeight) / 2 - minY * CONFIG.GRID_SIZE;

        this.entities.forEach(entity => {
            if (!entity.element) {
                entity.element = this.createEntityDOM(entity);
                this.dom.board.appendChild(entity.element);
            }

            const left = entity.x * CONFIG.GRID_SIZE + offsetX;
            const top = entity.y * CONFIG.GRID_SIZE + offsetY;
            
            entity.element.style.left = `${left}px`;
            entity.element.style.top = `${top}px`;
            
            // Update Visuals
            if (entity.isRotator) {
                entity.element.classList.add('rotator');
            }
            if (entity.isWall) {
                entity.element.classList.add('wall');
            }
            
            // Update Direction Symbol (Rotators change)
            if (entity.dir) {
                entity.element.textContent = ARROW_CHARS[entity.dir];
            }
        });

        if (this.isHintActive) this.updateHints();
    }

    createEntityDOM(entity) {
        const el = document.createElement('div');
        
        if (entity.isWall) {
            el.className = 'wall';
        } else {
            el.className = `arrow ${entity.colorClass}`;
            el.dataset.id = entity.id;
            el.addEventListener('click', (e) => this.handleArrowClick(entity, e));
        }
        
        return el;
    }

    handleArrowClick(arrow, event) {
        if (this.isBlocked(arrow)) {
            arrow.element.classList.add('blocked');
            setTimeout(() => arrow.element.classList.remove('blocked'), 200);
            return;
        }

        this.removeArrow(arrow);
    }

    isBlocked(arrow) {
        for (const other of this.entities) {
            if (other.id === arrow.id) continue;
            
            // Check blocking based on direction
            if (arrow.dir === 'R') {
                if (other.y === arrow.y && other.x > arrow.x) return true;
            }
            else if (arrow.dir === 'L') {
                if (other.y === arrow.y && other.x < arrow.x) return true;
            }
            else if (arrow.dir === 'D') {
                if (other.x === arrow.x && other.y > arrow.y) return true;
            }
            else if (arrow.dir === 'U') {
                if (other.x === arrow.x && other.y < arrow.y) return true;
            }
        }
        return false;
    }

    removeArrow(arrow) {
        // Animation
        arrow.element.classList.add(`fly-${arrow.dir}`);
        
        // Remove from logic
        this.entities = this.entities.filter(e => e.id !== arrow.id);
        
        // Cleanup DOM
        setTimeout(() => {
            if (arrow.element && arrow.element.parentNode) {
                arrow.element.parentNode.removeChild(arrow.element);
            }
        }, 500);

        // Check Win
        if (this.entities.filter(e => !e.isWall).length === 0) {
            setTimeout(() => this.showWin(), 600);
        } else {
            if (this.isHintActive) this.updateHints();
        }
    }

    toggleHint() {
        this.isHintActive = !this.isHintActive;
        if (this.isHintActive) {
            this.updateHints();
        } else {
            this.entities.forEach(e => {
                if (e.element) e.element.classList.remove('highlighted');
            });
        }
    }

    updateHints() {
        this.entities.forEach(e => {
            if (e.isWall) return;
            if (!this.isBlocked(e)) {
                e.element.classList.add('highlighted');
            } else {
                e.element.classList.remove('highlighted');
            }
        });
    }

    showWin() {
        const isLast = this.currentLevelIndex === rawLevels.length - 1;
        this.dom.title.textContent = isLast ? "Game Complete!" : "Level Complete";
        this.dom.buttons.next.textContent = isLast ? "Play Again" : "Next Level →";
        this.dom.overlay.classList.remove('hidden');
        
        // Save Progress
        SaveSystem.saveProgress(this.currentLevelIndex + 1);
        this.renderMenu(); // Update menu locks/unlocks (if we had them)
    }

    nextLevel() {
        if (this.currentLevelIndex < rawLevels.length - 1) {
            this.currentLevelIndex++;
        } else {
            this.currentLevelIndex = 0;
        }
        this.loadLevel(this.currentLevelIndex);
    }

    // --- Menu Logic ---
    renderMenu() {
        this.dom.levelGrid.innerHTML = '';
        rawLevels.forEach((level, index) => {
            const btn = document.createElement('button');
            btn.className = 'level-btn';
            const isCompleted = index < SaveSystem.getProgress();
            const isCurrent = index === SaveSystem.getProgress();
            // Optional: visual style for locked/completed
            
            btn.innerHTML = `<span class="level-number">${index + 1}</span><span>${level.name}</span>`;
            btn.addEventListener('click', () => {
                this.loadLevel(index);
                this.closeMenu();
            });
            this.dom.levelGrid.appendChild(btn);
        });
    }

    openMenu() {
        this.dom.menuOverlay.classList.remove('hidden');
    }

    closeMenu() {
        this.dom.menuOverlay.classList.add('hidden');
    }
}

// ==========================================
// 5. INITIALIZATION
// ==========================================
const game = new Game();
game.init();
