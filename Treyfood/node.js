function toggleMenu() {
  var menu = document.getElementById("popout-menu");
  menu.classList.toggle("show");
}

window.onclick = function(event) {
  if (!event.target.matches('#menu-btn')) {
    var dropdowns = document.getElementsByClassName("menu-content");
    for (var i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}


function toggleMenu() {
  var menu = document.getElementById("popout-ordr");
  menu.classList.toggle("show");
}

window.onclick = function(event) {
  if (!event.target.matches('#ordr-btn')) {
    var dropdowns = document.getElementsByClassName("ordr-content");
    for (var i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}

