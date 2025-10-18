$(document).ready(async function () {
  let params = extractParams();
  let guideId = params.get("guidID");
  if (!guideId) {
    return;
  }
  let guideObject = await getGuideByID(guideId);
  console.log(guideObject);
  if (!guideObject || !guideObject.steps || guideObject.steps.length <= 0) {
    notFoundContentBuilder();
    return;
  }
  renderPageSections(guideObject);
});

function renderPageSections(guideObj) {
  renderPageTitleSection(guideObj);
  renderSteps(guideObj.steps);
}

function renderPageTitleSection(categoryObject) {
  let result = titleSectionBuilder(categoryObject);
  document.getElementById("title_container").innerHTML = "";
  document.getElementById("title_container").innerHTML = result;
}

function renderSteps(list) {
  let result = buildStepsGrid(list);
  document.getElementById("steps-container").innerHTML = "";
  document.getElementById("steps-container").innerHTML = result;
}

function buildStepsGrid(list) {
  let itemsGridDesign = ``;
  list.forEach((element) => {
    itemsGridDesign += stepBuilder(element);
  });
  return itemsGridDesign;
}

function stepBuilder(item) {
  let itemDesign = `<div class="row align-items-center mb-4  p-3 rounded-5 stepContanierColor">
           <div class="col-md-6">
               <h2 id="step1">Step ${item.orderby}: ${item.title}</h2>
               <h2 id="step1">الخطوة ${item.orderby}: ${item.title_ar}</h2>
               <p>${item.lines[0].text_rendered}</p>
               <p>${item.lines[0].text_rendered_ar}</p>
           </div>
           <div class="col-md-6">
           ${mediaBuilder(item.media)}
           </div>
       </div>`;
  return itemDesign;
}

function notFoundContentBuilder() {
  let itemDesign = `<h2 class="m-auto vh-100 justify-content-center text-center">No Data Found!</h2>`;
  document.getElementById("nodatafound").innerHTML = "";
  document.getElementById("nodatafound").innerHTML = itemDesign;
}

function mediaBuilder(mediaObj) {
  let media = "";
  if (mediaObj.type === "image") {
    mediaObj.data.forEach((item) => {
      media += `<img src="${item.standard}" class="img-fluid m-3" alt="Power Off Image">`;
    });
  }
  if (mediaObj.type === "embed") {
    console.log(mediaObj.data.html);
    media = `${mediaObj.data.html}`;
  }

  return media;
}

function titleSectionBuilder(guide) {
  let guideTitleDesign = ` <h1 class="text-center">${guide.title}</h1>`;
  return guideTitleDesign;
}