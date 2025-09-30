//  1) sortirovka
//  2) udalenie po vibrannomu elementu (mojno vibirat 1 element)
//  3) (+ , -) knopki dlya uvelicenie ili umenwenie texta vnutri li)
let myForm = document.forms.toDoForm;
let myList = document.querySelector('.list-group');
let container = document.querySelector('.container');
let sortArg = 1; //По возрастанию
let fontSize = 15;

//Обработка кнопок форм
container.addEventListener('submit', function() {
    event.preventDefault();

    let title = myForm.title.value;
    // Добавление
    if (event.submitter.classList.contains('add-value')) {
        if (title.trim()) {
            let li = document.createElement('li');
            li.innerHTML = `<span>${title}</span>  <div class="btns">
                    <bt class="isDone">✔</bt>
                    <bt class="removeBtn">❌</bt> </div>`;
            li.className = 'list-group-item';
            li.style.fontSize = fontSize + 'px';
            myList.append(li);
        }
        myForm.reset();

    //Удаление выделенного значения
    } else if (event.submitter.classList.contains('clear-value')) {
        for (let i = myList.children.length - 1; i >=0 ; i--) {  
            if (myList.children[i].classList.contains('done')) {
                myList.children[i].remove();
            }            
        }
        myForm.reset();
    
    //Очистка списка
    } else if (event.submitter.classList.contains('clear-list')) {
        myList.innerHTML = '';
    
    //Сортировка
    } else if (event.submitter.classList.contains('sort-list')) {        
        let arr = Array.from(myList.children);
        // console.log(myList.children);
        if (arr.length) {
            arr.sort(
                (s1, s2) => 
                sortArg * s1.querySelector('span').textContent.localeCompare(s2.querySelector('span').textContent)
            );
        }
        myList.innerHTML = '';
        arr.forEach(element => {
            myList.append(element);
        });

        if (sortArg > 0){
            setSortElemVisability('sortup','sortdown');
        } else {
            setSortElemVisability('sortdown','sortup');
        }
        sortArg = - sortArg;

    } else if (event.submitter.classList.contains('size-up')) {     
        fontSize += 1;
        for (const child of myList.children) {
            child.style.fontSize = fontSize + 'px';
        }

    } else if (event.submitter.classList.contains('size-down') && fontSize > 5) {           
        fontSize -= 1;
        for (const child of myList.children) {
            child.style.fontSize = fontSize + 'px';
        }
    }
});

//Обработка кнопок строки
myList.addEventListener('click', function() {
    if (event.target.className == 'removeBtn') {
        event.target.parentElement.parentElement.remove();
    } else if (event.target.className == 'isDone') {
        if (event.target.parentElement.parentElement.classList.contains('done')) {
            event.target.parentElement.parentElement.classList.remove('done');
        } else {
            event.target.parentElement.parentElement.classList.add('done');
        }
    }
})

//Отображение иконок сортировки по возрастанию/по убыванию
function setSortElemVisability(visElemName,unvisElemName){
    document.getElementsByName(visElemName)[0].style.display = 'inline';
    document.getElementsByName(unvisElemName)[0].style.display = 'none';
}






