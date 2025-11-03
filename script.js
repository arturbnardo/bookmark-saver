const addBookmarkBtn = document.getElementById("add-bookmark");
const bookmarkList = document.getElementById("bookmark-list");
const bookmarkNameInput = document.getElementById("bookmark-name");
const bookmarkUrlInput = document.getElementById("bookmark-url");



addBookmarkBtn.addEventListener("click", function () {
  const name = bookmarkNameInput.value.trim();
  const url = bookmarkUrlInput.value.trim();

  if(!name || !url) {
    alert("Please enter both name and url!")
    return;
  } else {
    if(!url.startsWith("http://") && !url.startsWith("https://")) {
      alert("Please enter a valid url starting with http://");
      return;
    }
    addBookmark(name,url);
    saveBookmark(name,url);
    bookmarkNameInput.value = "";
    bookmarkUrlInput.value = "";
  }
});

function addBookmark(name, url) {
  const li = document.createElement("li");
  const link = document.createElement("a");
  link.href = url;
  link.textContent = name;
  link.target = "_blank";

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove"
  removeBtn.addEventListener("click", function () {
    bookmarkList.removeChild(li)
  })
}