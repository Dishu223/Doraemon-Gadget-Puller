$(document).ready(function() {
    const getGadgetBtn = $('#get-gadget-btn');
    const gadgetCard = $('#gadget-card');
    const gadgetName = $('#gadget-name');
    const gadgetImage = $('#gadget-image');
    const gadgetDescription = $('#gadget-description');
    const loadingSpinner = $('#loading-spinner');
    const initialMessage = $('#initial-message');

    let isFetching = false;

    // Function to fetch a random gadget from our JSON file
    function fetchRandomGadget() {
        if (isFetching) return;
        isFetching = true;

        initialMessage.hide();
        gadgetCard.removeClass('show').addClass('hidden');

        // A small delay to ensure the card hides before the spinner appears
        setTimeout(() => {
            loadingSpinner.show();

            // Use jQuery's $.ajax() to make the request to our local file
            $.ajax({
                url: 'gadgets.json',
                method: 'GET',
                dataType: 'json',
                success: function(data) {
                    const randomIndex = Math.floor(Math.random() * data.length);
                    const randomGadget = data[randomIndex];

                    gadgetName.text(randomGadget.name);
                    gadgetImage.attr('src', randomGadget.image);
                    gadgetDescription.text(randomGadget.description);

                    // Animate the gadget card into view
                    loadingSpinner.hide();
                    gadgetCard.removeClass('hidden').addClass('show');
                    isFetching = false;
                },
                error: function() {
                    loadingSpinner.hide();
                    initialMessage.text('Failed to fetch gadgets. Please try again.').show();
                    isFetching = false;
                }
            });
        }, 600); // Matching the CSS transition duration
    }

    getGadgetBtn.on('click', fetchRandomGadget);

    // Initial message on load
    initialMessage.show();
});