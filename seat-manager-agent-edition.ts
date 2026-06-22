type SeatValue = 0 | 1;
type SeatMatrix = SeatValue[][];

interface SeatPosition {
	row: number;
	col: number;
}

interface SeatCount {
	occupied: number;
	available: number;
}

interface AdjacentSeatSearchResult {
	found: boolean;
	seats: [SeatPosition, SeatPosition] | null;
	message: string;
}

const TOTAL_ROWS = 8;
const TOTAL_COLS = 10;
const AVAILABLE: SeatValue = 0;
const OCCUPIED: SeatValue = 1;

function initializeSeatingMatrix(rows: number = TOTAL_ROWS, cols: number = TOTAL_COLS): SeatMatrix {
	return Array.from({ length: rows }, () => Array.from({ length: cols }, () => AVAILABLE));
}

function displaySeatingRoom(matrix: SeatMatrix): void {
	const rowCount = matrix.length;
	const colCount = matrix[0]?.length ?? 0;

	console.log("\nSCREEN\n");
	console.log(`    ${Array.from({ length: colCount }, (_, index) => String(index + 1).padStart(2, " ")).join(" ")}`);

	for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
		const rowLabel = String(rowIndex + 1).padStart(2, " ");
		const rowView = matrix[rowIndex]
			.map((seat) => (seat === OCCUPIED ? " X" : " L"))
			.join(" ");
		console.log(`${rowLabel} |${rowView}`);
	}

	console.log("");
}

function reserveSeat(matrix: SeatMatrix, rowNumber: number, colNumber: number): string {
	const rowIndex = rowNumber - 1;
	const colIndex = colNumber - 1;

	if (
		rowIndex < 0 ||
		rowIndex >= matrix.length ||
		colIndex < 0 ||
		colIndex >= (matrix[0]?.length ?? 0)
	) {
		return `Reservation failed: seat (${rowNumber}, ${colNumber}) is out of bounds.`;
	}

	if (matrix[rowIndex][colIndex] === OCCUPIED) {
		return `Reservation failed: seat (${rowNumber}, ${colNumber}) is already occupied.`;
	}

	matrix[rowIndex][colIndex] = OCCUPIED;
	return `Reservation confirmed: seat (${rowNumber}, ${colNumber}) is now occupied.`;
}

function countSeatStatus(matrix: SeatMatrix): SeatCount {
	let occupied = 0;
	let available = 0;

	for (const row of matrix) {
		for (const seat of row) {
			if (seat === OCCUPIED) {
				occupied++;
			} else {
				available++;
			}
		}
	}

	return { occupied, available };
}

function findFirstAdjacentAvailableSeats(matrix: SeatMatrix): AdjacentSeatSearchResult {
	const rowCount = matrix.length;

	for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
		const row = matrix[rowIndex];

		for (let colIndex = 0; colIndex < row.length - 1; colIndex++) {
			if (row[colIndex] === AVAILABLE && row[colIndex + 1] === AVAILABLE) {
				const firstSeat: SeatPosition = { row: rowIndex + 1, col: colIndex + 1 };
				const secondSeat: SeatPosition = { row: rowIndex + 1, col: colIndex + 2 };

				return {
					found: true,
					seats: [firstSeat, secondSeat],
					message: `Adjacent seats found: (${firstSeat.row}, ${firstSeat.col}) and (${secondSeat.row}, ${secondSeat.col}).`
				};
			}
		}
	}

	return {
		found: false,
		seats: null,
		message: "No adjacent available seats were found."
	};
}

function fillRoom(matrix: SeatMatrix, value: SeatValue): void {
	for (let rowIndex = 0; rowIndex < matrix.length; rowIndex++) {
		for (let colIndex = 0; colIndex < matrix[rowIndex].length; colIndex++) {
			matrix[rowIndex][colIndex] = value;
		}
	}
}

function printStatus(matrix: SeatMatrix): void {
	const { occupied, available } = countSeatStatus(matrix);
	console.log(`Occupied seats: ${occupied}`);
	console.log(`Available seats: ${available}`);
}

function runScenario(name: string, matrix: SeatMatrix, reservationChecks: Array<[number, number]>): void {
	console.log(`================ ${name} ================`);
	displaySeatingRoom(matrix);

	if (reservationChecks.length > 0) {
		console.log("Reservation checks:");
		for (const [row, col] of reservationChecks) {
			console.log(`- ${reserveSeat(matrix, row, col)}`);
		}
		console.log("\nRoom state after reservation checks:");
		displaySeatingRoom(matrix);
	}

	const adjacentResult = findFirstAdjacentAvailableSeats(matrix);
	console.log(adjacentResult.message);
	printStatus(matrix);
	console.log("");
}

function createPartiallyFilledRoom(): SeatMatrix {
	const matrix = initializeSeatingMatrix();
	const occupiedSeats: Array<[number, number]> = [
		[1, 1],
		[1, 2],
		[2, 5],
		[3, 4],
		[4, 8],
		[6, 3],
		[7, 7],
		[8, 10]
	];

	for (const [row, col] of occupiedSeats) {
		matrix[row - 1][col - 1] = OCCUPIED;
	}

	return matrix;
}

function createNearlyFullScatteredSinglesRoom(): SeatMatrix {
	const matrix = initializeSeatingMatrix();
	fillRoom(matrix, OCCUPIED);

	const availableSingleSeats: Array<[number, number]> = [
		[1, 1],
		[2, 3],
		[3, 5],
		[4, 7],
		[5, 9],
		[6, 2],
		[7, 4],
		[8, 6]
	];

	for (const [row, col] of availableSingleSeats) {
		matrix[row - 1][col - 1] = AVAILABLE;
	}

	return matrix;
}

function createFullRoom(): SeatMatrix {
	const matrix = initializeSeatingMatrix();
	fillRoom(matrix, OCCUPIED);
	return matrix;
}

function runAllScenarios(): void {
	const emptyRoom = initializeSeatingMatrix();
	runScenario("Scenario 1: Empty Room", emptyRoom, [
		[1, 1],
		[1, 1],
		[9, 2]
	]);

	const partiallyFilledRoom = createPartiallyFilledRoom();
	runScenario("Scenario 2: Partially Filled Room", partiallyFilledRoom, [
		[2, 5],
		[2, 6]
	]);

	const nearlyFullRoom = createNearlyFullScatteredSinglesRoom();
	runScenario("Scenario 3: Nearly Full Room (Scattered Singles)", nearlyFullRoom, [
		[1, 1],
		[2, 3]
	]);

	const fullRoom = createFullRoom();
	runScenario("Scenario 4: Full Room", fullRoom, [
		[4, 4]
	]);
}

runAllScenarios();
