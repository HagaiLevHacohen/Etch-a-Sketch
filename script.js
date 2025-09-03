


let sqaure_num = 16;
drawSquares(sqaure_num);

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