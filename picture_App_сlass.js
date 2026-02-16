window.addEventListener("load", main);

function main() {
	const game = new  App();
}

class App {
	picForGame = [];
	picture = null;

	constructor() {
		this.addListenerButtonGame();
		this.addListenerSelect();

		this.addListenerButtonCreatePic();
		this.addListenerButtonSizePic();
		this.addListenerButtonReady();
		this.addListenerButtonBack();
		this.addListenerButtonCreateFile();

		this.addListenerButtonGoStart();
	}

	addListenerButtonGoStart() {
		let clickBtnGoStart = () => {
			const DivBtnDraw = document.getElementById('btns-draw');
			DivBtnDraw.style.display = 'none'
			const DivBtnGame = document.getElementById('btns-game');
			DivBtnGame.style.display = 'none'
			const divPic = document.getElementById('game-board-container');
			divPic.style.display = 'none'
			const divBtnSize = document.getElementById('btns-size');
			divBtnSize.style.display = 'none'
			const divBtnCreate = document.getElementById('btns-create');
			divBtnCreate.style.display = 'none'
			const divChangeGame = document.getElementById('div-choice-game');
			divChangeGame.style.display = 'none'
			const divChangePic = document.getElementById('div-choice-pic');
			divChangePic.style.display = 'none'
			const divBtnStart = document.getElementById('btns-start');
			divBtnStart.style.display = 'flex'

			btnGoStart.style.display = 'none'

		}
		const btnGoStart = document.getElementById('btn-go-start');
		btnGoStart.addEventListener('click', clickBtnGoStart);
	}

	addListenerButtonCreatePic() {
		let clickBtnCreatePic = () => {
			const btnGoStart = document.getElementById('btn-go-start');
			btnGoStart.style.display = 'block'
			const divBtnSize = document.getElementById('btns-size');
			divBtnSize.style.display = 'flex'
			const divBtnStart = document.getElementById('btns-start');
			divBtnStart.style.display = 'none'
			//btnCreatePic.removeEventListener('click', clickBtnCreatePic);
		}
		const btnCreatePic = document.getElementById('btn-create-pic');
		btnCreatePic.addEventListener('click', clickBtnCreatePic);
	}

	addListenerButtonBack() {
		let clickBtnBack = () => {
			const divPic = document.getElementById('game-board-container');
			divPic.style.display = 'none'
			const DivBtnDraw = document.getElementById('btns-draw');
			DivBtnDraw.style.display = 'none'
			const divBtnCreate = document.getElementById('btns-create');
			divBtnCreate.style.display = 'none';
			const btnCreateFile = document.getElementById('btn-create-file');
			btnCreateFile.style.display = 'none'
			const divBtn = document.getElementById('btns-size');
			divBtn.style.display = 'flex'
			//btnCreatePic.removeEventListener('click', clickBtnCreatePic);
		}
		const btnBack = document.getElementById('btn-back');
		btnBack.addEventListener('click', clickBtnBack);
	}

	addListenerButtonSizePic() {
		let clickBtnSizePic = (e) => {
			let elementsFromPoint = document.elementsFromPoint(e.clientX, e.clientY);
			for(let i = 0; i < elementsFromPoint.length; i++) {
				let element = elementsFromPoint[i];
				if(element.dataset.name == 'btn') {
					const divPic = document.getElementById('game-board-container');
					divPic.style.display = 'flex'
					this.picture = null;
					this.picture = new DrawPicture(this,Number(element.dataset.size));
					break;
				}
			}

			const divBtnCreate = document.getElementById('btns-create');
			divBtnCreate.style.display = 'flex'
			const DivBtnDraw = document.getElementById('btns-draw');
			DivBtnDraw.style.display = 'flex'
			const divBtnSize = document.getElementById('btns-size');
			divBtnSize.style.display = 'none'
		}
		const btnSizePic = document.querySelectorAll('.btn-size');
		btnSizePic.forEach(btn => {
			btn.addEventListener('click', clickBtnSizePic);
		})
	}

	addListenerButtonReady() {
		let clickBtnReady = () => {
			let grid = this.picture.createGridForGame()
			if(!grid) { return }
			this.picForGame.push({
				isOpen: false,
				cols: grid[0].length,
				rows: grid.length,
				grid: grid,
				rowNumber: this.picture.createRowNumberForGame(),
				colNumber: this.picture.createColNumberForGame()
			})
			this.picture = null;
			//btnReady.removeEventListener('click', clickBtnReady);
			//this.addListenerButtonCreateFile();
			const btnCreateFile = document.getElementById('btn-create-file');
			btnCreateFile.style.display = 'block'
		}
		const btnReady = document.getElementById('btn-ready');
		btnReady.style.display = 'block'
		btnReady.addEventListener('click', clickBtnReady);
	}

	addListenerButtonCreateFile() {
		let clickBtnCreateFile = () => {
			let picForGameSTR = JSON.stringify(this.picForGame);
console.log(picForGameSTR);

			//const blob = new Blob([picForGameSTR], {type: 'application/json'});
			//const url = URL.createObjectURL(blob);
			//const link = document.createElement('a');
			//link.href = url;
			//link.download = 'users.json';
			//link.click();
			//URL.revokeObjectURL(url);

		}
		const btnCreateFile = document.getElementById('btn-create-file');
		btnCreateFile.addEventListener('click', clickBtnCreateFile);
	}


	addListenerButtonGame() {
		let clickBtnGame = () => {
			const divBtnStart = document.getElementById('btns-start');
			divBtnStart.style.display = 'none';

		const btnGoStart = document.getElementById('btn-go-start');
			btnGoStart.style.display = 'block';
			const divChangeGame = document.getElementById('div-choice-game');
			divChangeGame.style.display = 'flex';

		}
		const btnGame = document.getElementById('btn-game');
		btnGame.addEventListener('click', clickBtnGame);
	}

	addListenerSelect() {
		let changeSelect = (event) => {	

			const choicePicture = new Picture(event.target.value);

			const divChangeGame = document.getElementById('div-choice-game');
			divChangeGame.style.display = 'none';
			select.value = '';
			if(event.target.value == '') { return }
		}

		const select = document.getElementById("myselect");
		select.addEventListener('change', changeSelect);
	}



}
