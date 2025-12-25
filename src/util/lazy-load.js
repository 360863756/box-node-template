(function () {
    const regexp = /rv:([0-9.]+)\) like gecko/;
    const isIE = !!regexp.test(navigator.userAgent.toLowerCase());
    const isSupportWebp = function (){
        const ele = window.document.createElement("canvas");
        if (ele.getContext && ele.getContext("2d")) {
            return ele.toDataURL("image/webp").indexOf("webp") > -1;
        }
        return false;
    }();

    function lazyLoad() {
        if ("IntersectionObserver" in window) {
            const images = document.querySelectorAll(".data-mylazy~img");
            const config = {
                rootMargin: "0px 0px 0px 0px",
                threshold: 0
            };
            // eslint-disable-next-line no-use-before-define
            const observer = new IntersectionObserver(onIntersection, config);

            // eslint-disable-next-line no-inner-declarations
            function onIntersection(entries) {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const image = entry.target;
                        const source = image.parentElement.querySelector('.data-mylazy');
                        let srcset = source.getAttribute("data-srcset") || source.dataset.srcset;
                        if (srcset.toLowerCase().indexOf(".gif") > -1 || !isSupportWebp) {
                            srcset = srcset.replace("/filters:format(webp)", "");
                            source.type = "image/jpeg";
                        }
                        if (source instanceof Image) {
                            if (source.src !== srcset) {
                                source.src = srcset;
                            }
                        } else if (source.srcset !== srcset) {
                            source.srcset = srcset;
                        }
                        observer.unobserve(source);
                    }
                });
            }

            images.forEach((image) => {
                observer.observe(image);
            });
        } else {
            const images = document.querySelectorAll(".data-mylazy~img");
            for (let i = 0; i < images.length; i+=1) {
                const image = images[i];
                const source = image.parentElement.querySelector('.data-mylazy');
                let srcset = source.getAttribute("data-srcset") || source.dataset.srcset;
                if (srcset.toLowerCase().indexOf(".gif") > -1 || !isSupportWebp) {
                    srcset = srcset.replace("/filters:format(webp)", "");
                    source.type = "image/jpeg";
                }
                if (source instanceof Image) {
                    if (source.src !== srcset) {
                        source.src = srcset;
                    }
                } else if (isIE) {
                    const imgDom = source.parentElement.querySelector(".data-mylazy+img");
                    if (imgDom.src !== srcset) {
                        imgDom.src = srcset;
                    }
                } else if (source.srcset !== srcset) {
                    source.srcset = srcset;
                }
            }
        }
    }
    window.addEventListener("DOMContentLoaded", () => {
        lazyLoad();
    });
    const observe = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.addedNodes[0] && (mutation.addedNodes[0] instanceof HTMLElement)) {
                lazyLoad();
            }
        });
    });
    observe.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
