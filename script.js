


let sqaure_num = 16;
drawSquares(sqaure_num);

const square_num_btn = document.querySelector("#square-num");
square_num_btn.addEventListener("click", squareNumClick);
const reset_btn = document.querySelector("#reset");
reset_btn.addEventListener("click", resetClick);



function colorSquare(event){
    event.target.style.backgroundColor = "black";
}


function drawSquares(square_num){
    let num_of_squares = square_num * square_num;
    let square_dim = 600 / square_num;
    const grid = document.querySelector(".grid");
    grid.replaceChildren();
    for(let i = 0; i < num_of_squares; i++){
        const square = document.createElement("div");
        square.style.width = square_dim.toString() + "px";
        square.style.height = square_dim.toString() + "px";
        square.style.backgroundColor = "white";
        square.style.border = "1px solid black";
        square.addEventListener('mouseenter', colorSquare);
        grid.appendChild(square);
    }
}

function squareNumClick(){
    while(true){
        sqaure_num = parseInt(window.prompt("Enter the new grid size"));
        // Check if the number is valid
        if (sqaure_num >= 1 && sqaure_num <= 100) {
            break; // exit the loop if input is valid
        }
        alert("Please enter a valid number between 1 and 100.");
    }

    drawSquares(sqaure_num);
}

function resetClick(){
    const grid = document.querySelector(".grid");
    for (child of grid.children) {
        child.style.backgroundColor = "white";
    }
}