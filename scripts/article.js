const backToTop = document.querySelector("#back-to-top");
backToTop.addEventListener('click', () => {
    document.querySelector('a[name="top"]').scrollIntoView({ behavior: 'smooth' });
})

const params = new URLSearchParams(window.location.search);
const articleIndex = params.get('articleIndex'); // cvt to integer?

const response = await fetch('../blog.json');
const articles = await response.json();
const article = articles[articleIndex];

const mainImg = document.querySelector("#main-img");
if (!article.img.toLowerCase().startsWith("https://")) {
    mainImg.src = "../" + article.img;
} else {
    mainImg.src = article.img;
}

const mainHeading = document.querySelector("#article-header h1");
mainHeading.innerText = article.title;

const articleTags = document.querySelector("#article-tags");
article.tags.forEach((tag) => {
    const div = document.createElement("div");
    div.className = "tag";
    div.innerText = tag;
    articleTags.append(div);
});

const authorImg = document.querySelector("#article-metadata .author img");
authorImg.src = "../" + article.author_img;

const authorName = document.querySelector("#article-metadata .author-name");
authorName.innerText = article.author;

const publishDateTime = document.querySelector("#article-metadata .date-time");
publishDateTime.innerText = "Published " + article.publish_date_time;

const articleContentArea = document.querySelector("#article-content");
const articleFile = await fetch(`${article.link}.html`);
const articleContent = await articleFile.text();

articleContentArea.innerHTML = articleContent;

if (window.MathJax) {
    await MathJax.startup.promise;
    await MathJax.typesetPromise([articleContentArea]);
}