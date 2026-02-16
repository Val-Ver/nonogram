
class Game {
	picture = {};
	cols = 0;
	rows = 0;
	grid = [];
	rowNumber = [];
	colNumber = [];
	isRenderer = null;

	constructor(picture) {
		this.picture = picture
		this.grid = picture.grid;
		this.cols = picture.cols;
		this.rows = picture.rows;
		this.rowNumber = picture.rowNumber;
		this.colNumber = picture.colNumber;
		this.isRenderer = new RendererPic(picture);
		this.isRenderer.showPicture(this)
		this.clearBoard()

	}

	makeMarkGrid(coordRow, coordCol) {
		this.grid[coordRow][coordCol].mark = true;
	}

	clearMarkGrid(coordRow, coordCol) {
		this.grid[coordRow][coordCol].mark = false;
	}

	clearBoard() {
		for(let row = 0; row < this.rows; row++) {
			for(let col = 0; col < this.cols; col++) {
				this.grid[row][col].mark = false;
			}
		}
		this.isRenderer.clearPicture()
	}

	finishGame() {
		if(this.checkReady()) {
			this.isRenderer.drawWin();
			this.picture.isOpen = true;

		} else {
			this.isRenderer.drawError();
		}

	}

	checkReady() {
		for(let row = 0; row < this.rows; row++) {
			for(let col = 0; col < this.cols; col++) {
				if(this.grid[row][col].pic != this.grid[row][col].mark) {
					return false;
				}
			}
		}
		return true;
	}
	
	checkLineCol(coordCol) {
		let markArrCol = []
		let count = 0;
		for(let row = 0; row <  this.rows; row++) {
			if(this.grid[row][coordCol].mark) {
				count++
				if(row == this.rows - 1) {
					markArrCol.push(count);
					count = 0;
 				}
			} else {
				if(count > 0) {
					markArrCol.push(count);
					count = 0;
				}
			}
		}

		let colArr = this.colNumber[coordCol]
		if(colArr.length != markArrCol.length) { return false }

		for(let i = 0; i < colArr.length; i++) {
			if(colArr[i] != markArrCol[i]) { return false }
		}
		return true
	}

	checkLineRow(coordRow) {
		let markArrRow = []

		let count = 0;
		for(let col = 0; col <  this.cols; col++) {
			if(this.grid[coordRow][col].mark) {
				count++
				if(col == this.cols - 1) {
					markArrRow.push(count);
					count = 0;
 				}
			} else {
				if(count > 0) {
					markArrRow.push(count);
					count = 0;
				}
			}
		}

		let rowArr = this.rowNumber[coordRow]
		if(rowArr.length != markArrRow.length) { return false }

		for(let i = 0; i < rowArr.length; i++) {
			if(rowArr[i] != markArrRow[i]) { return false }
		}
		return true
	}
}

