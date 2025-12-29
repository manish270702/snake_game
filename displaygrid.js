function play() {
    let h = 32;
    let w = 32;
    let score = 0;
    document.querySelector(".score").innerText = score;


    maxscore = localStorage.getItem("maxscore") || 0;
    document.querySelector(".maxscore").innerText = maxscore;

    let board = document.querySelector(".board");
    board.innerHTML = ""; // clear board before starting again

    let cols = Math.floor(board.offsetWidth / w);
    let rows = Math.floor(board.offsetHeight / h);

    board.classList.add("grid");
    board.classList.add(`grid-cols-[repeat(${cols},minmax(0,1fr))]`);

    let blocks = [];

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            let block = document.createElement("div");
            block.classList.add("border", "w-8", "h-8");
            board.append(block);

            blocks[`${i}-${j}`] = block;
        }
    }

    let snake = [
        { x: 0, y: 3 },
        { x: 0, y: 2 },
        { x: 0, y: 1 }
    ];

    function render() {
        snake.forEach(part => {
            let parts = blocks[`${part.x}-${part.y}`];
            if (parts) parts.classList.add("bg-green-500");
        });
    }

    let direction = { x: 0, y: 1 };
    let newdirection = { x: 0, y: 1 };
    let baitposx = 0;
    let baitposy = 0;

    function gameOver() {
        clearInterval(gameLoop);

        const retryText = document.createElement("h1");
        retryText.classList.add(
            "text-3xl","font-bold","underline","absolute",
            "top-1/2","left-1/2","-translate-x-1/2","-translate-y-1/2",
            "cursor-pointer"
        );
        retryText.textContent = "Tap to Retry";
        retryText.id = "retry";

        if(score>maxscore){
            maxscore = score;

            localStorage.setItem("maxscore", maxscore);
            document.querySelector(".maxscore").innerText = maxscore;
        }

        document.querySelector(".board").appendChild(retryText);

        retryText.addEventListener("click", () => {
            retryText.remove();
            play();
        });
    }

    function moveSnake() {

        if (
            snake[0].x >= rows ||
            snake[0].y >= cols ||
            snake[0].x < 0 ||
            snake[0].y < 0 ||
            snake.slice(1).some(part => part.x == snake[0].x && part.y == snake[0].y)
        ) {
            gameOver();
            return;
        }

        direction = newdirection;

        let head = snake[0];
        let newHead = { x: head.x + direction.x, y: head.y + direction.y };
        snake.unshift(newHead);

        let tail = snake.pop();
        let tailBlock = blocks[`${tail.x}-${tail.y}`];
        if (tailBlock) tailBlock.classList.remove("bg-green-500");

        render();

        if (newHead.x == baitposy && newHead.y == baitposx) {
            score += 10;
            snake.push(tail);
            render();

            blocks[`${baitposy}-${baitposx}`].classList.remove("bg-red-500");
            bait();
        }

        document.querySelector(".score").innerText = score;
    }

    var gameLoop = setInterval(moveSnake, 100);

    function bait() {
        baitposx = Math.floor(Math.random() * cols);
        baitposy = Math.floor(Math.random() * rows);
        blocks[`${baitposy}-${baitposx}`].classList.add("bg-red-500");
    }

    bait();

    document.addEventListener("keydown", (e) => {
        switch (e.key.toLowerCase()) {
            case "arrowup":
                if (direction.x === 0) newdirection = { x: -1, y: 0 };
                break;
            case "arrowdown":
                if (direction.x === 0) newdirection = { x: 1, y: 0 };
                break;
            case "arrowleft":
                if (direction.y === 0) newdirection = { x: 0, y: -1 };
                break;
            case "arrowright":
                if (direction.y === 0) newdirection = { x: 0, y: 1 };
                break;
        }
    });
}


// --------------------------------------
// START TEXT
// --------------------------------------

const board = document.querySelector(".board");

const text = document.createElement('h1');
text.classList.add(
    "text-3xl","font-bold","underline","absolute",
    "top-1/2","left-1/2","-translate-x-1/2","-translate-y-1/2",
    "cursor-pointer"
);
text.textContent = "Tap to Play";

board.appendChild(text);

text.addEventListener("click", () => {
    text.remove();
    play();
});
