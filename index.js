const button = document.querySelector(".button");
const toggle = document.querySelector(".toggle");
const bintil = document.querySelector(".bintil");
const body = document.querySelector(".body");
const gunung = document.querySelector(".gunung");
const footer = document.querySelector(".footer");

let condition = true;

if (button && toggle) {
  button.addEventListener("click", change);
} else {
  console.error("Error!");
}

function change() {
  if (condition) {
    button.style.transform = "translateX(133px)";
    toggle.style.backgroundColor = "#93c5fd";
    body.style.backgroundColor = "#BDE8F5";
    bintil.style.display = "none";
    gunung.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path
          fill="#658C58"
          fill-opacity="1"
          d="M0,192L34.3,170.7C68.6,149,137,107,206,85.3C274.3,64,343,64,411,101.3C480,139,549,213,617,250.7C685.7,288,754,288,823,272C891.4,256,960,224,1029,192C1097.1,160,1166,128,1234,128C1302.9,128,1371,160,1406,176L1440,192L1440,320L1405.7,320C1371.4,320,1303,320,1234,320C1165.7,320,1097,320,1029,320C960,320,891,320,823,320C754.3,320,686,320,617,320C548.6,320,480,320,411,320C342.9,320,274,320,206,320C137.1,320,69,320,34,320L0,320Z"
        ></path>
      </svg>`;
    footer.innerHTML = `
    <footer
      class="footer absolute bottom-0 left-0 right-0 flex justify-center items-end"
    >
      <span
        class="gedung w-20 h-16 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-1 w-2 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-1 w-2 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-25 h-24 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-1 w-2 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-1 w-2 h-2 bg-blue-200"></div>
        <div class="absolute top-6 left-1 w-2 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-35 h-20 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-2 w-3 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-40 h-32 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-2 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-8 left-2 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-8 right-2 w-3 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-35 h-18 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-2 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-2 w-2 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-35 h-28 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-2 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-10 left-2 w-3 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-40 h-16 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-3 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-3 w-3 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-35 h-24 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-2 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-2 w-2 h-2 bg-blue-200"></div>
        <div class="absolute top-8 left-2 w-2 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-30 h-20 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-2 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-2 w-2 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-35 h-32 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-2 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-10 left-2 w-3 h-2 bg-blue-200"></div>
        <div class="absolute top-10 right-2 w-3 h-2 bg-blue-200"></div>
      </span>

      <span
        class="gedung w-35 h-18 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-2 h-2 bg-blue-200"></div>
        <div class="absolute top-1 right-2 w-2 h-2 bg-blue-200"></div>
      </span>
    </footer>`;
  } else {
    button.style.transform = "translateX(0px)";
    toggle.style.backgroundColor = "#1e40af";
    body.style.backgroundColor = "#0F2854";
    bintil.style.display = "grid";
    gunung.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path
          fill="#658C58"
          fill-opacity="1"
          d="M0,192L34.3,170.7C68.6,149,137,107,206,85.3C274.3,64,343,64,411,101.3C480,139,549,213,617,250.7C685.7,288,754,288,823,272C891.4,256,960,224,1029,192C1097.1,160,1166,128,1234,128C1302.9,128,1371,160,1406,176L1440,192L1440,320L1405.7,320C1371.4,320,1303,320,1234,320C1165.7,320,1097,320,1029,320C960,320,891,320,823,320C754.3,320,686,320,617,320C548.6,320,480,320,411,320C342.9,320,274,320,206,320C137.1,320,69,320,34,320L0,320Z"
        ></path>
      </svg>`;
    footer.innerHTML = `
    <footer
      class="footer absolute bottom-0 left-0 right-0 flex justify-center items-end"
    >
      <span
        class="gedung w-20 h-16 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-1 w-2 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-1 w-2 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-25 h-24 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-1 w-2 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-1 w-2 h-2 bg-yellow-400"></div>
        <div class="absolute top-6 left-1 w-2 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-35 h-20 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-2 w-3 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-40 h-32 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-2 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-8 left-2 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-8 right-2 w-3 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-35 h-18 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-2 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-2 w-2 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-35 h-28 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-2 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-10 left-2 w-3 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-40 h-16 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-3 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-3 w-3 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-35 h-24 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-2 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-2 w-2 h-2 bg-yellow-400"></div>
        <div class="absolute top-8 left-2 w-2 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-30 h-20 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-2 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-2 w-2 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-35 h-32 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-2 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-10 left-2 w-3 h-2 bg-yellow-400"></div>
        <div class="absolute top-10 right-2 w-3 h-2 bg-yellow-400"></div>
      </span>

      <span
        class="gedung w-35 h-18 bg-slate-600 border-1 border-slate-400 relative"
      >
        <div class="absolute top-1 left-2 w-2 h-2 bg-yellow-400"></div>
        <div class="absolute top-1 right-2 w-2 h-2 bg-yellow-400"></div>
      </span>
    </footer>`;
  }
  condition = !condition;
}
