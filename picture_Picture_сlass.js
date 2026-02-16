class Picture {
	arrPictures = [];
	game = null;
	isRenderer = null;
	arrOpenPicturesNumber = [];

	constructor(size) {
		this.arrPictures = this.getArrPictures(size)
		this.createChangePage();
		this.showOpenPicture();
	}

	getArrPictures(value) {
		switch(value) {
			case  '10': return picture10 ;
			case  '20': return picture20 ;
			case  '30': return picture30;
			default: return;
		}
	}
	
	createChangePage() {
		const boardChoice = document.getElementById('div-choice-pic');
		boardChoice.style.display = 'flex';
		boardChoice.innerHTML = '';
		const divPic = document.createElement("div");
		divPic.className = 'div-for-choice-pic';
		for(let i = 0; i < this.arrPictures.length; i++) {
			const pictureBoard = document.createElement("div");
			pictureBoard.className = 'choice-picture-board';
			pictureBoard.id = `picture-board-${i}`;

			const picture = document.createElement("div");
			picture.className = 'choice-picture';
			picture.id = `picture-${i}`;
			if(this.arrPictures[i].isOpen) {
				this.arrOpenPicturesNumber.push(i) // нужно поменять состояние в файле с картинками
			} else {
				picture.textContent = `${this.arrPictures[i].rows} x ${this.arrPictures[i].cols}`;
			}
			picture.addEventListener('click', () => {

				this.game = new Game(this.arrPictures[i]);
				boardChoice.style.display = 'none';
				const divPic = document.getElementById('game-board-container');
				divPic.style.display = 'flex'
				const DivBtnGame = document.getElementById('btns-game');
				DivBtnGame.style.display = 'flex';
				const DivBtnDraw = document.getElementById('btns-draw');
				DivBtnDraw.style.display = 'flex'
				this.addListenerButtonFinishGame();
				this.addListenerButtonClearGame();
			})
			pictureBoard.appendChild(picture);
			divPic.appendChild(pictureBoard);

		}
		boardChoice.appendChild(divPic);
	}

	showOpenPicture() {
		this.arrOpenPicturesNumber.forEach(number => {
			this.isRenderer = new RendererPic(this.arrPictures[number]);
			this.isRenderer.createGridInHTML(`picture-${number}`, `picture-${number}`);
			document.getElementById(`picture-${number}`).style.width = '100%';
			this.isRenderer.drawOpenPicture(`picture-${number}`);
		})
	}

	addListenerButtonFinishGame() {
		let clickBtnFinish = () => {
			if(this.game) { this.game.finishGame() }
			this.game = null;
			const DivBtnGame = document.getElementById('btns-game');
			DivBtnGame.style.display = 'none'
		}
		const btnFinish = document.getElementById('btn-finish-game');
		//btnFinish.style.display = 'block';
		if(btnFinish.onclick) { btnFinish.onclick = null } 
		btnFinish.onclick = clickBtnFinish;
		//btnFinish.addEventListener('click', clickBtnFinish);
	}

	addListenerButtonClearGame() {
		let clickBtnClear = () => {
			this.game.clearBoard()
		}
		const btnClear = document.getElementById('btn-clear-game');
		//btnClear.style.display = 'block';
		if(btnClear.onclick) { btnClear.onclick = null } 
		btnClear.onclick = clickBtnClear;
		//btnClear.addEventListener('click', clickBtnClear);
	}

}