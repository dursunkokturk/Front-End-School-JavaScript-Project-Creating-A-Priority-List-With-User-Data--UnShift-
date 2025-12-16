/*

Boş bir görev listesi oluşturunuz.

    Kullanıcıdan prompt ile kaç adet öncelikli görev eklemek istediğini alınız
    Girilen her görevi listenin başına unshift() ile ekleyiniz

İşlem bittikten sonra oluşan listeyi console'a yazdırınız

*/

let taskList = [];

let taskNumber = Number(prompt("Kaç Adet Öncelikli Görev Eklemek İstiyorsunuz?"));

for (i = 1; i <= taskNumber; i++) {
  let task = prompt(i+ ". Görevi Giriniz");
  taskList.unshift(task);
}

console.log(`Kullanıcıdan Alınan Görevlerin Öncelikli Listesi : ${taskList}`);