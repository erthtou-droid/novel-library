// أضف رواياتك وفصولك هنا.
const novels = [
  {
    id: "my-first-novel",
    title: "عنوان روايتك",
    description: "اكتب هنا نبذة قصيرة عن الرواية.",
    chapters: [
      {
        title: "الفصل الأول: البداية",
        content: `اكتب نص الفصل الأول هنا.

يمكنك ترك سطر فارغ بين الفقرات.`
      },
      {
        title: "الفصل الثاني: الطريق",
        content: `اكتب نص الفصل الثاني هنا.`
      }
    ]
  }
];

const app = document.querySelector("#app");
const homeLink = document.querySelector("#home-link");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function showLibrary() {
  app.replaceChildren();
  document.title = "مكتبة رواياتي";

  if (novels.length === 0) {
    app.append(makeElement("section", "empty-state", "لا توجد روايات منشورة حاليًا."));
    return;
  }

  app.append(makeElement("h1", "", "الروايات"));

  novels.forEach((novel) => {
    const card = makeElement("section", "novel-card");
    card.append(makeElement("h2", "", novel.title));
    card.append(makeElement("p", "description", novel.description));

    const readButton = makeElement("button", "", "اقرأ الرواية");
    readButton.type = "button";
    readButton.addEventListener("click", () => showNovel(novel, 0));

    card.append(readButton);
    app.append(card);
  });
}

function showNovel(novel, selectedChapterIndex) {
  app.replaceChildren();
  document.title = `${novel.title} — مكتبة رواياتي`;

  const backButton = makeElement("button", "back-button", "العودة إلى الروايات");
  backButton.type = "button";
  backButton.addEventListener("click", showLibrary);
  app.append(backButton);

  const reader = makeElement("section", "reader");
  reader.append(makeElement("h1", "", novel.title));

  if (!novel.chapters || novel.chapters.length === 0) {
    reader.append(makeElement("p", "", "لم تُضف فصول لهذه الرواية بعد."));
    app.append(reader);
    return;
  }

  const layout = makeElement("div", "reader-layout");
  const chapterList = makeElement("nav", "chapter-list");
  chapterList.setAttribute("aria-label", "فصول الرواية");
  const chapterContent = makeElement("article", "chapter-content");

  novel.chapters.forEach((chapter, index) => {
    const chapterButton = makeElement("button", "chapter-button", chapter.title);
    chapterButton.type = "button";

    if (index === selectedChapterIndex) {
      chapterButton.classList.add("active");
      chapterButton.setAttribute("aria-current", "page");
    }

    chapterButton.addEventListener("click", () => showNovel(novel, index));
    chapterList.append(chapterButton);
  });

  const selectedChapter = novel.chapters[selectedChapterIndex];
  chapterContent.append(makeElement("h2", "", selectedChapter.title));
  chapterContent.append(makeElement("div", "chapter-text", selectedChapter.content));

  layout.append(chapterList, chapterContent);
  reader.append(layout);
  app.append(reader);
}

homeLink.addEventListener("click", (event) => {
  event.preventDefault();
  showLibrary();
});

showLibrary();
