const images = document.querySelectorAll('.image-container img');
const viewImage = document.querySelector('.view-image');
const fullImage = document.querySelector('.view-image img');
const closeBtn = document.querySelector('.view-image span');

for(let image of images) {
    image.addEventListener('click', function(e) {
        viewImage.style.display = 'flex';
        fullImage.src = e.target.src;
    });
}

closeBtn.addEventListener('click', function() {
    viewImage.style.display = 'none';
});