const onClickAdd = () => {
    // テキストボックスの値を取得する
    const inputText = document.getElementById('add-text').value;
    // 初期化する
    document.getElementById('add-text').value = '';
    // 未完了リストを作成する
    createIncompleteList(inputText);
}

// 渡された引数を元に未完了リストを作成する関数
const createIncompleteList = (todo) => {
     // liタグを作成する
     const li = document.createElement('li');


     // divタグを作成する
     const div = document.createElement('div');
     div.className = 'list-row';
 
 
     // pタグを作成する
     const p = document.createElement('p');
     p.className = 'todo-item';
     p.innerText = todo;
 
     // buttonタグを作成する
     const completeButton = document.createElement('button');
     completeButton.innerText = '完了';
     completeButton.addEventListener('click', () => {
         // 押された完了ボタンの親にあるliタグ配下の完了ボタンと削除ボタンを削除する
         const moveTarget = completeButton.closest('li');
         completeButton.nextElementSibling.remove();
         completeButton.remove();
         // 戻すボタンを生成してdivタグに追加する
         const returnButton = document.createElement('button');
         returnButton.innerText = '戻す';
         returnButton.addEventListener('click', () => {
             // TODOの内容を取得し、未完了リストを作成する
             const todoText = returnButton.previousElementSibling.innerText;
             createIncompleteList(todoText);
             // 完了リストから削除
             returnButton.closest('li').remove();
         });
         // 戻すボタンをdivタグに追加する
         moveTarget.firstChild.appendChild(returnButton);
         // 完了リストに追加
         document.getElementById('complete-list').appendChild(moveTarget);
     });
 
     const deleteButton = document.createElement('button');
     deleteButton.innerText = '削除';
     deleteButton.addEventListener('click', () => {
         // 押された削除ボタンの親にあるliタグを削除する
         const deleteTarget = deleteButton.closest('li');
         document.getElementById('incomplete-list').removeChild(deleteTarget);
     })
 
 
     // 
     div.appendChild(p);
     div.appendChild(completeButton);
     div.appendChild(deleteButton);
     li.appendChild(div);
 
     // 未完了リストに追加
     document.getElementById('incomplete-list').appendChild(li);
 }


document.getElementById('add-button').addEventListener('click', onClickAdd);