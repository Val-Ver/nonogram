class RendererPic {
	picture = null;
	cols = 0;
	rows = 0;
	grid = [];
	rowNumber = [];
	colNumber = [];

	clickPlayerOnNumber = null;
	cellMouseDown = null;

	statusForMark = 'draw pic'
	isGame = false;
	game = null;

	constructor(picture) {
		this.picture = picture;
		this.cols = picture.cols;
		this.rows = picture.rows;
		this.grid = picture.grid;
		this.rowNumber = picture.rowNumber;
		this.colNumber = picture.colNumber;
	}

	drawPicture() {
		this.clearGridInHTML()
		this.createGridInHTML();
		this.addListenersMoveToCell();
		this.addListenerGameButtons();
	}

	showPicture(game) {
		this.isGame = true;
		this.game = game;
		this.createGridInHTML();
		this.drawRowNumber();
		this.drawColNumber();
		this.addListenersToNumber();
		this.addListenersMoveToCell();
		this.addListenerGameButtons();
	}
	clearPicture() {
		const cells = document.querySelectorAll('.cell');
		cells.forEach(cell => {	cell.className = 'cell' })
		
		const numberRows = document.querySelectorAll('.number-row-count');
		numberRows.forEach(numberRow => {numberRow.style.textDecoration = 'none'});
		
		const numberCols = document.querySelectorAll('.number-col-count');
		numberCols.forEach(numberCol => {numberCol.style.textDecoration = 'none'});
	}

	clearGridInHTML() {
		const picture = document.getElementById('picture-board');
		picture.innerHTML = '';
		const numberRowDiv = document.getElementById('picture-row');
		numberRowDiv.style.gridTemplateRows = `repeat(${this.rows}, ${100 / this.rows}%)`;
		numberRowDiv.innerHTML = '';
		const numberColDiv = document.getElementById('picture-col');
		numberColDiv.style.gridTemplateColumns = `repeat(${this.cols}, ${100 / this.cols}%)`;
		numberColDiv.innerHTML = ''
	}

	createGridInHTML(element1 = 'game-board', element2 = 'picture-board') {
		if(element1) {
			const board = document.getElementById(element1);
			board.style.aspectRatio = `${this.cols} / ${this.rows}`;
			if(this.cols < this.rows) {
//board.style.width = `${Math.round(90 / this.rows * this.cols)}%`
				board.style.width = `${90 / this.rows * this.cols + 1}%`;
			} else { board.style.width = '90%' } 
			//board.style.display = 'flex';
		}
		const picture = document.getElementById(element2);
		picture.innerHTML = '';
		picture.style.gridTemplateColumns = `repeat(${this.cols}, ${100 / this.cols}%)`;
		picture.style.gridTemplateRows = `repeat(${this.rows}, ${100 / this.rows}%)`;

		for(let row = 0; row < this.rows; row++) {
			for(let col = 0; col < this.cols; col++) {
				const cell = document.createElement("div");
				cell.className = 'cell';
				cell.id = `cell-${row}-${col}`;
				cell.dataset.name = 'cell';
				cell.dataset.row = `${row}`;
				cell.dataset.col = `${col}`;
				if((row + 1) % 5 == 0 && row + 1 < this.rows) {
					cell.style.borderBottom = '1px solid black';
				}
				if((row + 1) % 5 == 1 && row + 1 < this.rows && row != 0) {
					cell.style.borderTop = '1px solid black';
				}
				if((col + 1) % 5 == 0 && col + 1 < this.cols) {
					cell.style.borderRight = '1px solid black';
				}
				if((col + 1) % 5 == 1 && col + 1 < this.cols && col != 0) {
					cell.style.borderLeft = '1px solid black';
				}
				picture.appendChild(cell);
			}
		}
	}

	addListenerGameButtons() {
		let clickBtnGame = (e) => {	
			let elementsFromPoint = document.elementsFromPoint(e.clientX, e.clientY);
			for(let i = 0; i < elementsFromPoint.length; i++) {
				let element = elementsFromPoint[i];
				if(element.className == 'btn-game') {
					if(!this.game && element.id == 'btn-not-pic') { return }
					this.statusForMark = this.getStatusForMark(element.id) 
				}
			}
		}
		const btns = document.querySelectorAll(".btn-game");
		btns.forEach(btn => {
			btn.addEventListener('click', clickBtnGame);
		})
	
	}

	getStatusForMark(value) {
		switch(value) {
			case  'btn-clear-mark': return 'clear';
			case  'btn-has-pic':  return 'draw pic';
			case  'btn-not-pic':  return 'empty';
			default: return;
		}
	}

	addListenersMoveToCell() {
		let isDraw = false;
		let firstCell = {};
		let lastCell = {};
		let direction = '';

		this.cellMouseDown = (e) => {
			isDraw = true;
			let elementsFromPoint = document.elementsFromPoint(e.clientX, e.clientY);
			for(let i = 0; i < elementsFromPoint.length; i++) {					let element = elementsFromPoint[i];
				if(element.dataset.name == 'cell') {
					element.className = 'cell';
					firstCell = {row: element.dataset.row, col: element.dataset.col};
					if(this.game) {
						this.addHighlightNumbers(element.dataset.row, element.dataset.col)
						this.markCellForGame(element, element.dataset.row, element.dataset.col);
						this.markNumberLine(element.dataset.row, element.dataset.col);
						this.drawMarkLine(element.dataset.row, element.dataset.col);
					} else {
						this.markCellForCreatePic(element, element.dataset.row, element.dataset.col);
					}	
					break;
				}
			}		
		}
		
		let cellMouseMove = (e) => {
			if(!isDraw) { return }

			let elementsFromPoint = document.elementsFromPoint(e.clientX, e.clientY);
			for(let i = 0; i < elementsFromPoint.length; i++) {
				let element = elementsFromPoint[i];
				if(element.dataset.name == 'cell') {			
					if(direction) {
						if(direction == 'row' 
						&& firstCell.row != element.dataset.row ) { return }
						if(direction == 'col' 
						&& firstCell.col != element.dataset.col) { return }
					}
						if(firstCell.row == element.dataset.row 
						&& firstCell.col == element.dataset.col) {
							element.className = 'cell';
							if(this.game) {
								this.markCellForGame(element, element.dataset.row, element.dataset.col);
								this.markNumberLine(element.dataset.row, element.dataset.col);
								this.drawMarkLine(element.dataset.row, element.dataset.col);
							} else {
								this.markCellForCreatePic(element, element.dataset.row, element.dataset.col);
							}
						}
					if(firstCell.row == element.dataset.row 
					&& firstCell.col != element.dataset.col) {
						direction = 'row'
						element.className = 'cell';
						if(this.game) {
							this.markCellForGame(element, element.dataset.row, element.dataset.col);
							this.markNumberLine(element.dataset.row, element.dataset.col);
							this.drawMarkLine(element.dataset.row, element.dataset.col);
						} else {
							this.markCellForCreatePic(element, element.dataset.row, element.dataset.col);
						}
					}
					if(firstCell.col == element.dataset.col 
					&& firstCell.row != element.dataset.row) {
						direction = 'col'
						element.className = 'cell';
						if(this.game) {
							this.markCellForGame(element, element.dataset.row, element.dataset.col);
							this.markNumberLine(element.dataset.row, element.dataset.col);
							this.drawMarkLine(element.dataset.row, element.dataset.col);
						} else {
							this.markCellForCreatePic(element, element.dataset.row, element.dataset.col);
						}
					}
				break;
				}
			}
		}

		const cells = document.querySelectorAll('.cell');
		cells.forEach(cell => {
			cell.addEventListener('mousedown', this.cellMouseDown);
			cell.addEventListener('mousemove',cellMouseMove);

			let cellMouseUp = (e) => {
				isDraw = false;
				direction = '';
				this.removeHighlightNumbers();
				cell.removeEventListener('mousemove',cellMouseMove);
				cell.removeEventListener('mouseup',cellMouseUp)
			}
			cell.addEventListener('mouseup',cellMouseUp)
		})
	}

	markCellForGame(element, coordRow, coordCol) {
		switch(this.statusForMark) {
			case 'clear': 		this.game.clearMarkGrid(coordRow, coordCol);
						break;
			case 'draw pic': 	this.game.makeMarkGrid(coordRow, coordCol);
						element.classList.add('mark-cell');
						break;
			case 'empty': 		this.game.clearMarkGrid(coordRow, coordCol);
						element.classList.add('mark');
						break;
			default: return;
		}
	}

	markCellForCreatePic(element, coordRow, coordCol) {
		switch(this.statusForMark) {
			case 'clear': 		this.picture.clearPicGrid(coordRow, coordCol);
						break;
			case 'draw pic': 	this.picture.makePicGrid(coordRow, coordCol);
						element.classList.add('draw-cell');
						break;
			default: return;
		}
	}

	addListenersToNumber() {
		this.clickPlayerOnNumber = (e) => {
			if(!this.game) { return }
			let elementsFromPoint = document.elementsFromPoint(e.clientX, e.clientY);
			for(let i = 0; i < elementsFromPoint.length; i++) {
				let element = elementsFromPoint[i];
				if(element.dataset.name  == 'number') {
					element.classList.toggle('mark-number')	
					break;
				}
			}
		}

		const numberscol = document.querySelectorAll('.count-col');
		numberscol.forEach(number => {
			number.addEventListener('click', this.clickPlayerOnNumber);
		})
		const numbersrow = document.querySelectorAll('.count-row');
		numbersrow.forEach(number => {
			number.addEventListener('click', this.clickPlayerOnNumber);
		})

	}

	markNumberLine(coordRow, coordCol) {
		const numbersRow = document.querySelectorAll('.number-row-count');
		if(this.game.checkLineRow(coordRow)) {
			numbersRow[coordRow].style.textDecoration = 'line-through';
		} else {
			numbersRow[coordRow].style.textDecoration = 'none';

		}

		const numbersCol = document.querySelectorAll('.number-col-count');
		if(this.game.checkLineCol(coordCol)) {
			numbersCol[coordCol].style.textDecoration = 'line-through';
		} else {
			numbersCol[coordCol].style.textDecoration = 'none';
		}	
	}
	
	drawMarkLine(coordRow, coordCol) {
		const cells = document.querySelectorAll('.cell');

		for(let i = 0; i < cells.length; i++) {
			if(cells[i].className == 'cell mark-cell') { continue }
			if(cells[i].dataset.row == coordRow) {
				if(this.game.checkLineRow(coordRow)) {
					cells[i].classList.add('mark');
				}
			}

			if(cells[i].dataset.col == coordCol) {
				if(cells[i].className == 'cell mark-cell') { continue }
				if(this.game.checkLineCol(coordCol)) {
					cells[i].classList.add('mark');
				}
			}
		}
	}

	addHighlightNumbers(coordRow, coordCol) {
		const numbersRow = document.querySelectorAll('.number-row-count');
		numbersRow[coordRow].classList.add('highlight')

		const numbersCol = document.querySelectorAll('.number-col-count');
		numbersCol[coordCol].classList.add('highlight')
	}

	removeHighlightNumbers() {
		const numbersRow = document.querySelectorAll('.number-row-count');
		numbersRow.forEach(number => number.classList.remove('highlight'))

		const numbersCol = document.querySelectorAll('.number-col-count');
		numbersCol.forEach(number => number.classList.remove('highlight'))
	}

	drawRowNumber() {
		const numberRowDiv = document.getElementById('picture-row');
		numberRowDiv.style.gridTemplateRows = `repeat(${this.rows}, ${100 / this.rows}%)`;
		numberRowDiv.innerHTML = '';
		for(let i = 0; i < this.rowNumber.length; i++) {
			const numberRow = document.createElement("div");
			numberRow.className = 'number-row-count';
			if((i + 1) % 5 == 0 && i + 1 < this.rowNumber.length) {
				numberRow.style.borderBottom = '1px solid black';
			}
			if((i + 1) % 5 == 1 && i + 1 < this.rowNumber.length && i != 0) {
				numberRow.style.borderTop = '1px solid black';
			}

			for(let j = 0; j < this.rowNumber[i].length; j++) {
				const countRow = document.createElement("div");
				countRow.dataset.name = 'number';
				countRow.className = 'count-row';
				countRow.textContent = `${this.rowNumber[i][j]}`;
				numberRow.appendChild(countRow);
			}
			numberRowDiv.appendChild(numberRow);
		}
	}

	drawColNumber() {
		const numberColDiv = document.getElementById('picture-col');
		numberColDiv.style.gridTemplateColumns = `repeat(${this.cols}, ${100 / this.cols}%)`;
		numberColDiv.innerHTML = '';
		for(let i = 0; i < this.colNumber.length; i++) {
			const numberCol = document.createElement("div");
			numberCol.className = 'number-col-count';
			if((i + 1) % 5 == 0 && i + 1 < this.colNumber.length) {
				numberCol.style.borderRight = '1px solid black';
			}
			if((i + 1) % 5 == 1 && i + 1 < this.colNumber.length && i != 0) {
				numberCol.style.borderLeft = '1px solid black';
			}
			for(let j = 0; j < this.colNumber[i].length; j++) {
				const countCol = document.createElement("div");
				countCol.dataset.name = 'number';
				countCol.className = 'count-col';
				countCol.textContent = `${this.colNumber[i][j]}`;
				numberCol.appendChild(countCol);
			}
			numberColDiv.appendChild(numberCol);
		}
	}

	removeEventListeners() {
		const cells = document.querySelectorAll('.cell');
		cells.forEach(cell => {
			cell.removeEventListener('mousedown', this.cellMouseDown);
		})

		const numberscol = document.querySelectorAll('.count-col');
		numberscol.forEach(number => {
			number.removeEventListener('click', this.clickPlayerOnNumber);
		})
		const numbersrow = document.querySelectorAll('.count-row');
		numbersrow.forEach(number => {
			number.removeEventListener('click', this.clickPlayerOnNumber);
		})
	}
	
	drawWin() {
		this.removeEventListeners();
		const cells = document.querySelectorAll('.cell');
		cells.forEach(cell => {	cell.className = 'cell' });
		for(let row = 0; row < this.rows; row++) {
			for(let col = 0; col < this.cols; col++) {
				if(this.grid[row][col].pic) {
					for(let i = 0; i < cells.length; i++) {
						let cell = cells[i];
						if(cell.dataset.row == row 
						&& cell.dataset.col == col) {
							cell.classList.add('win-cell');
							break;
						}
					}
				}
			}
		}
	}

	drawError() {
		this.removeEventListeners();
		for(let row = 0; row < this.rows; row++) {
			for(let col = 0; col < this.cols; col++) {
				if(this.grid[row][col].pic != this.grid[row][col].mark) {
					const cells = document.querySelectorAll('.cell');
					for(let i = 0; i < cells.length; i++) {
						let cell = cells[i];
						if(cell.dataset.row == row 
						&& cell.dataset.col == col) {
							if(this.grid[row][col].pic) {
								cell.classList.add('error-pic-cell');
							} else {
								cell.className = 'cell';
								cell.classList.add('error-mark-cell');
							}
							break;
						}
					}
				}
			}
		}
	}
	drawOpenPicture(element) {
		const ricture = document.getElementById(element);
		const cells = ricture.querySelectorAll('.cell');
		cells.forEach(cell => {cell.style.border = 'none' });
		for(let row = 0; row < this.rows; row++) {
			for(let col = 0; col < this.cols; col++) {
				if(this.grid[row][col].pic) {
					for(let i = 0; i < cells.length; i++) {
						let cell = cells[i];
						if(cell.dataset.row == row 
						&& cell.dataset.col == col) {
							cell.classList.add('open-cell');
							break;
						}
					}
				}
			}
		}
	}
}