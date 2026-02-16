class DrawPicture {
	cols = 0;
	rows = 0;
	grid = [];
	rowNumber = [];
	colNumber = [];
	app = null;
	isRenderer = null;

	constructor(app, size) {
		this.app = app;
		this.cols = size;
		this.rows = size;
		this.isRenderer = new RendererPic(this);

		this.createClearGrid();
		this.isRenderer.drawPicture()
		
	}

	createGridForGame() {
		let grid1 = []
		for(let row = 0; row < this.rows; row++) {
			for(let col = 0; col < this.cols; col++) {
				if(this.grid[row][col].pic) {
					grid1.push(this.grid[row])
					break
				}
			}
		}

		let grid2 = []
		let grid3 = []
		for(let col = 0; col < grid1[0].length; col++) {
			grid2[col] = []
			for(let row = 0; row < grid1.length; row++) {
				grid2[col].push(grid1[row][col])
			}
			if(!grid2[col].every(cell => cell.pic == false)) {
				grid3.push(grid2[col])
			}
		}

		let grid4 = []
		for(let row = 0; row < grid3[0].length; row++) {
			grid4[row] = []
			for(let col = 0; col < grid3.length; col++) {
				grid4[row].push(grid3[col][row])
			}
		}
		return grid4
	}
	
	createRowNumberForGame() {
		let temp = [];
		for(let i = 0; i < this.rowNumber.length; i++) {
			if(this.rowNumber[i].length > 0) {
				temp.push(this.rowNumber[i]);
			}	
		}
		return temp;
	}

	createColNumberForGame() {
		let temp = [];
		for(let i = 0; i < this.colNumber.length; i++) {
			if(this.colNumber[i].length > 0) {
				temp.push(this.colNumber[i]);
			}	
		}
		return temp;
	}
	createClearGrid() {
		this.grid = [];
		for(let row = 0; row < this.rows; row++) {
			this.grid[row] = [];
			for(let col = 0; col < this.cols; col++) {
				this.grid[row][col] = {
					pic: false,
					mark: false
				}
			}
		}
	}


	makePicGrid(coordRow, coordCol) {
		this.grid[coordRow][coordCol].pic = true;
		this.countRowNumber();
		this.countColNumber();
	}

	clearPicGrid(coordRow, coordCol) {
		this.grid[coordRow][coordCol].pic = false;
		this.countRowNumber();
		this.countColNumber();
	}

	countRowNumber() {
		//let rowNumber = []
		let count = 0;
		for(let row = 0; row < this.rows; row++) {
			this.rowNumber[row] = []
			for(let col = 0; col < this.cols; col++) {
				if(this.grid[row][col].pic) {
					count++;
					if(col == this.cols - 1) {
						this.rowNumber[row].push(count);
						count = 0;
 					}
				} else {
					if(count > 0) {
						this.rowNumber[row].push(count);
						count = 0;
					}
				}
			}
		}
		this.isRenderer.drawRowNumber();
	}

	countColNumber() {
		//let colNumber = []
		let count = 0;
		for(let col = 0; col < this.cols; col++) {
			this.colNumber[col] = []
			for(let row = 0; row < this.rows; row++) {
				if(this.grid[row][col].pic) {
					count++;
					if(row == this.rows - 1) {
						this.colNumber[col].push(count);
						count = 0;
 					}
				} else {
					if(count > 0) {
						this.colNumber[col].push(count);
						count = 0;
					}
				}
			}
		}
		this.isRenderer.drawColNumber();
	}

}