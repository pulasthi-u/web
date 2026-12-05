const backToTop = document.querySelector("#back-to-top");
backToTop.addEventListener('click', () => {
    document.querySelector('a[name="top"]').scrollIntoView({ behavior: 'smooth' });
})

const params = new URLSearchParams(window.location.search);
const articleIndex = params.get('articleIndex'); // cvt to integer?

const response = await fetch('../blog.json');
const articles = await response.json();
const article = articles[articleIndex];

const articleContentArea = document.querySelector("#article-content");
const articleFile = await fetch(`${article.link}.html`);
const articleContent = await articleFile.text();

articleContentArea.innerHTML = articleContent;

if (window.MathJax) {
    await MathJax.startup.promise;
    await MathJax.typesetPromise([articleContentArea]);
}