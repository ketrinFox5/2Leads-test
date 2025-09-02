$(function() {
    $(".quiz-content .container").removeClass("fullHeight");
    $(".content").removeClass("center");
    $(".quiz-answers .btn").on("click", function() {
        let $currentStep = $(this).closest(".quiz");
        let $currentStepNum = parseInt($currentStep.data("step"));
        let $nextStep = $('.quiz[data-step="' + ($currentStepNum + 1) + '"]');

        $currentStep.fadeOut(400, function() {
            $currentStep.removeClass("active");

            if ($nextStep.length > 0) {
                $nextStep.fadeIn(400).addClass("active");

                $('.steps .step[data-step="' + ($currentStepNum + 1) + '"]').addClass("active");
            } else {
                $(".steps").fadeOut(100);

                $(".title").fadeOut(200, function() {
                    $(this).html("спасибо за <span>ответы!</span>").fadeIn(400);
                });

                $(".description").fadeOut(200, function() {
                    $(this).text("Мы ценим ваше мнение и благодарим за уделенное время. Ваши ответы помогают нам стать лучше.").fadeIn(400);
                });

                $(".content").addClass("center");
                $(".quiz-content .container").addClass("fullHeight");
            }
        })
    })
})