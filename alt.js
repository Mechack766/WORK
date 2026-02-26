/**
 * Countdown Timer (Readable Version)
 * Original: willmyerscode/countdown-timer
 */

class WMCountdownTimer {
  static emitEvent(eventName, detail = {}, target = document) {
    if (!eventName) return;
    const event = new CustomEvent(eventName, {
      bubbles: true,
      cancelable: true,
      detail
    });
    return target.dispatchEvent(event);
  }

  constructor(element) {
    element.setAttribute("data-loading-state", "loading");

    this.el = element;
    this.countdownDate = new Date(element.countdownDate);

    const dateAttr = element.getAttribute("data-date");
    if (dateAttr) {
      const parsedDate = new Date(dateAttr);

      if (isNaN(parsedDate) || parsedDate === "Invalid Date") {
        const error = document.createElement("p");
        error.classList.add("show-in-editor");
        error.innerHTML =
          'Invalid Date format. Use <em>YYYY-MM-DD</em>T<em>HH:MM:SS</em>';
        element.append(error);
      } else {
        this.countdownDate = parsedDate;
      }
    }

    this.timezone = element.timezone;
    const customTimezone = element.getAttribute("data-timezone");
    if (customTimezone) this.timezone = customTimezone;

    this.init();
  }

  init() {
    this.setWidth();
    this.updateCountdown();
    this.handleDividers();
    this.bindEvents();
    this.resizeEvent();

    WMCountdownTimer.emitEvent("wmCountdownTimer:loaded");
  }

  handleDividers() {
    if (this.el.countdownFormat === "ddhh") {
      this.el.querySelector(".minute-divider").style.display = "none";
      this.el.querySelector(".hour-divider").style.display = "none";
    }

    if (this.el.countdownFormat === "hhmmss") {
      this.el.querySelector(".day-divider").style.display = "none";
    }
  }

  setWidth() {
    const section = this.el.querySelector(".countdown-section");
    if (window.getComputedStyle(section).display !== "block") return;

    const digits = this.el.querySelectorAll(
      '[data-wm-plugin="countdown-timer"] .digits'
    );

    let maxWidth = 0;

    digits.forEach(d => {
      d.style.minWidth = "";
      maxWidth = Math.max(maxWidth, d.offsetWidth);
    });

    digits.forEach(d => {
      d.style.minWidth = `${maxWidth}px`;
    });
  }

  updateCountdown() {
    const interval = setInterval(() => {
      const now =
        this.timezone === "Local"
          ? Date.now()
          : new Date(
              new Date().toLocaleString("en-US", {
                timeZone: this.timezone
              })
            ).getTime();

      let distance = this.countdownDate.getTime() - now;

      const dayDigit = this.el.querySelector(".day-digit");
      const hourDigit = this.el.querySelector(".hour-digit");
      const minuteDigit = this.el.querySelector(".minute-digit");
      const secondDigit = this.el.querySelector(".second-digit");

      if (this.el.countdownFormat === "ddhhmmss") {
        let days = Math.floor(distance / 86400000);
        let hours = Math.floor((distance % 86400000) / 3600000);
        let minutes = Math.floor((distance % 3600000) / 60000);
        let seconds = Math.floor((distance % 60000) / 1000);

        dayDigit.textContent = String(days).padStart(2, "0");
        hourDigit.textContent = String(hours).padStart(2, "0");
        minuteDigit.textContent = String(minutes).padStart(2, "0");
        secondDigit.textContent = String(seconds).padStart(2, "0");
      }

      if (this.el.countdownFormat === "hhmmss") {
        let hours = Math.floor(distance / 3600000);
        let minutes = Math.floor((distance % 3600000) / 60000);
        let seconds = Math.floor((distance % 60000) / 1000);

        hourDigit.textContent = String(hours).padStart(2, "0");
        minuteDigit.textContent = String(minutes).padStart(2, "0");
        secondDigit.textContent = String(seconds).padStart(2, "0");

        this.el.querySelector(".days").style.display = "none";
      }

      if (this.el.countdownFormat === "ddhh") {
        let days = Math.floor(distance / 86400000);
        let hours = Math.floor((distance % 86400000) / 3600000);

        dayDigit.textContent = String(days).padStart(2, "0");
        hourDigit.textContent = String(hours).padStart(2, "0");

        this.el.querySelector(".minutes").style.display = "none";
        this.el.querySelector(".seconds").style.display = "none";
      }

      if (isNaN(distance) || distance <= 0) {
        dayDigit.textContent =
          hourDigit.textContent =
          minuteDigit.textContent =
          secondDigit.textContent =
            "00";

        clearInterval(interval);
      }

      this.el.setAttribute("data-loading-state", "complete");
    }, 1000);
  }

    bindEvents() {
      window.addEventListener("resize", () => this.resizeEvent());
    }
  
    resizeEvent() {
      this.setWidth();
    }
  }
