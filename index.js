//image container
const catImage = document.getElementById("catImage");
// tags container
const tags = document.getElementById("cat-tags");

// all buttons
const buttons = document.querySelectorAll("button");

for (const button of buttons) {
  button.addEventListener("click", () => getRandomCat(button.id));
}

async function getRandomCat(id) {
  switch (id) {
    case "randomCatBtn":
      // fetch random cat
      const res = await fetch("https://cataas.com/cat?json=true");
      const data = await res.json();

      // set cat image src
      catImage.src = `${data.url}`;

      // set cat tags
      tags.innerText = data.tags.join(", ");

      console.log(data);
      break;

    case "catByTagBtn":
      // get tag input value
      const catByTagInput = document.getElementById("catByTagInput");
      const tag = catByTagInput.value.trim();

      // edge case: if no tag is entered
      if (!tag) return alert("Please enter a tag");

      // fetch cat by tag
      const resTag = await fetch(`https://cataas.com/api/cats?tags=${tag}`);
      const dataTag = await resTag.json();

      // edge case: if no cat is found with the tag
      if (dataTag.length === 0) return alert("No cats found with this tag");

      // get random cat from the array
      const randomIndex = Math.floor(Math.random() * dataTag.length);

      // set cat image src
      catImage.src = `https://cataas.com/cat/${dataTag[randomIndex].id}`;
      tags.innerText = dataTag[randomIndex].tags.join(", ");
      console.log(dataTag);
      break;

    case "catSayingTextBtn":
      // get text input value
      const catSayingTextInput = document.getElementById("catSayingTextInput");
      const text = catSayingTextInput.value.trim();

      // edge case: if no text is entered
      if (!text) return alert("Please enter some text");

      // fetch cat saying text
      const resText = await fetch(
        `https://cataas.com/cat/says/${text}?json=true`
      );
      const dataText = await resText.json();

      // set cat image src
      catImage.src = `${dataText.url}`;
      tags.innerText = dataText.tags.join(", ");
      console.log(dataText);
      break;

    case "catImageSizeBtn":
      // get size select value
      const catImageSizeSelect = document.getElementById("catImageSizeSelect");
      const size = catImageSizeSelect.value;

      // edge case: if no size is selected
      if (!size) return alert("Please select size");

      // specify width based on size
      let catImageWidth;
      switch (size) {
        case "XSmall":
          catImageWidth = "100";
          break;
        case "Small":
          catImageWidth = "200";
          break;
        case "Medium":
          catImageWidth = "400";
          break;
        case "Large":
          catImageWidth = "600";
          break;
      }

      // fetch cat by size
      const resSize = await fetch(
        `https://cataas.com/cat?width=${catImageWidth}`
      );

      // set cat image src
      catImage.src = `${resSize.url}`;
      tags.innerText = data.tags.join(", ");

      console.log(resSize);
      break;

    default:
      const resDefault = await fetch("https://cataas.com/cat?json=true");
      const dataDefault = await resDefault.json();
      catImage.src = `${dataDefault.url}`;
      tags.innerText = dataDefault.tags.join(", ");
      console.log(dataDefault);
      break;
  }
}

getRandomCat();

// randomCatBtn.addEventListener("click", async () => {
//   const res = await fetch("https://cataas.com/cat?json=true");
//   const data = await res.json();
//   catImage.src = `${data.url}`;
//   tags.innerText = data.tags.join(", ");
//   console.log(data);
// });

// catByTagBtn.addEventListener("click", async () => {
//   const tag = catByTagInput.value.trim();
//   if (!tag) return alert("Please enter a tag");
//   const res = await fetch(`https://cataas.com/api/cats?tags=${tag}`);
//   const data = await res.json();
//   if (data.length === 0) return alert("No cats found with this tag");
//   const randomIndex = Math.floor(Math.random() * data.length);
//   catImage.src = `https://cataas.com/cat/${data[randomIndex].id}`;
//   tags.innerText = data[randomIndex].tags.join(", ");
//   console.log(data);
// });

// catSayingTextBtn.addEventListener("click", async () => {
//   const text = catSayingTextInput.value.trim();
//   if (!text) return alert("Please enter some text");
//   const res = await fetch(`https://cataas.com/cat/says/${text}?json=true`);
//   const data = await res.json();
//   catImage.src = `${data.url}`;
//   tags.innerText = data.tags.join(", ");
//   console.log(data);
// });

// catImageSizeBtn.addEventListener("click", async () => {
//   const size = catImageSizeSelect.value;
//   if (!size) return alert("Please select size");

//   console.log(size);

//   let catImageWidth;
//   switch (size) {
//     case "XSmall":
//       catImageWidth = "100";
//       break;
//     case "Small":
//       catImageWidth = "200";
//       break;
//     case "Medium":
//       catImageWidth = "400";
//       break;
//     case "Large":
//       catImageWidth = "600";
//       break;
//   }
//   const res = await fetch(`https://cataas.com/cat?width=${catImageWidth}`);
//   console.log(res);
//   // const data = await res.json();
//   catImage.src = `${res.url}`;
//   tags.innerText = data.tags.join(", ");
// });
