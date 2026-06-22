const movieSeats: Array<Array<number>> = [//array of arrays representing a  movie theater and its seating arrangement, 0 means the seat is available and 1 means the seat is taken 
  [0,0,0,0,0,0,0,0,1,0],
  [0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,1,0],
  [0,0,0,0,0,0,0,0,0,0],
  [0,0,1,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,1,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0]
  
 
];

function displaySeats(): string {// this function will display the layout grid of the movie theater seats with X representing the taken seats and L representing the available seats 
    let renderedSeats: string[] = [];

    for (const row of movieSeats) {
        let renderedRow = "";

        for (const seat of row) {
            renderedRow += seat === 0 ? "L" : "X";
        }


        renderedSeats.push(renderedRow);
    }
    

    return "    Screen" + "\n" + "\n" + '  0123456789' + "\n" + '0 ' +renderedSeats[0] + "\n" + '1 ' +renderedSeats[1] + "\n" + '2 ' +renderedSeats[2] + "\n" + '3 ' +renderedSeats[3] + "\n" + '4 ' +renderedSeats[4] + "\n" + '5 ' +renderedSeats[5] + "\n" + '6 ' +renderedSeats[6] + "\n" + '7 ' +renderedSeats[7] ;
}

console.log(displaySeats())



function reserveSeat(row: number, seat: number): void {
    if (movieSeats[row][seat] === 0) {
        movieSeats[row][seat] = 1;
        console.log(`You have reserved seat ${seat} in row ${row}.`);
    } else {
        console.log(`Seat ${seat} in row ${row} is already reserved.`);
    }
}

function checkAvailableSeats():string { // this function will count the number of available and unavailable seats add the counts to the variables availableSeats and unavailableSeats and return a string with the counts of available and unavailable seats
    let availableSeats: number = 0;
    let unavailableSeats: number = 0;

    for (const row of movieSeats) {
        for (const seat of row) {
            if (seat === 0) {
                availableSeats++;
            } else {
                unavailableSeats++;
            }
        }
    }
    return `Available seats: ${availableSeats}, Unavailable seats: ${unavailableSeats}`;
}


//console.log(checkAvailableSeats())

function findAdjacentSeat(rownum: number, colnum: number): string {// this function will check if the seat at the given row and column number is available and if the adjacent seats are also available if they are it will return a string with the location of the adjacent seats if not it will return a string saying that there are no adjacent seats available for the selection at this time
    if (movieSeats[rownum][colnum] === 0 && movieSeats[rownum][colnum + 1] === 0) {
        return `Adjacent seats found at row ${rownum} at seats ${colnum} and ${colnum + 1}.`;
    } 
    else if (movieSeats[rownum][colnum] === 0 && movieSeats[rownum][colnum - 1] === 0) {
        return `Adjacent seats found at row ${rownum} at seats ${colnum} and ${colnum - 1}.`;
    } 
    else {
        return 'No adjacent seats available for your selection at this time.';
    }
}

///console.log(findAdjacentSeat(1, 2))