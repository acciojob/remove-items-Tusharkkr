
		let select = document.querySelector("#colorSelect");
		let option = document.querySelectorAll('option')
        let btn = document.querySelector('input')
		console.log(select.value);
		
		for(let t of option){
			btn.addEventListener('click',()=>{
              if(t.value==select.value){
				let val = t.value
				 t.remove()
			}
			});
		}
