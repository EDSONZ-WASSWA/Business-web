// Car data with image paths from carData array
const carData = {
  tesla: {
    name: "Tesla Model S",
    year: 2023,
    type: "Electric Sedan",
    price: "UGX 85M",
    mileage: "25,000 miles",
    images: ["public/rolls_royce.jpg", "public/tesla2.jpg", "public/tesla3.jpg","public/tesla1.jpg"],
    specs: {
      engine: "Dual Motor Electric",
      horsepower: "513 HP",
      acceleration: "3.1s (0-60)",
      topSpeed: "155 mph",
      range: "412 miles",
      color: "Pearl Black",
      transmission: "Automatic",
      drivetrain: "AWD",
    },
    features: ["Autopilot", "Premium Audio", "Glass Roof", "Heated Seats", "Supercharging"],
  },
  bmw: {
    name: "BMW 3 Series",
    year: 2022,
    type: "Luxury Sedan",
    price: "UGX 95M",
    mileage: "15,000 miles",
    images: ["public/bmw3s.jpg", "public/rolls_royce3.jpg", "public/rolls_royce3.jpg"],
    specs: {
      engine: "3.0L Turbocharged",
      horsepower: "382 HP",
      acceleration: "4.4s (0-60)",
      topSpeed: "146 mph",
      fuelEconomy: "28 MPG",
      color: "Alpine White",
      transmission: "Automatic",
      drivetrain: "RWD",
    },
    features: ["iDrive 8", "Leather Interior", "M Sport Package", "Navigation", "Heated Seats"],
  },
  audi: {
    name: "Audi A4",
    year: 2023,
    type: "Premium Sedan",
    price: "UGX 450M",
    mileage: "12,000 miles",
    images: ["public/audiA4.jpg", "public/Audi1.jpg", "public/rolls_royce1.jpg"],
    specs: {
      engine: "2.0L Turbocharged",
      horsepower: "261 HP",
      acceleration: "5.7s (0-60)",
      topSpeed: "145 mph",
      fuelEconomy: "32 MPG",
      color: "Mythos Black",
      transmission: "Automatic",
      drivetrain: "FWD",
    },
    features: ["Audi MMI", "Virtual Cockpit", "LED Headlights", "Adaptive Suspension", "Bang & Olufsen Audio"],
  },
  mercedes: {
    name: "Mercedes C-Class",
    year: 2022,
    type: "Executive Sedan",
    price: "UGX 75M",
    mileage: "18,000 miles",
    images: ["public/Mercedes C-Class.jpg", "public/benz1.jpg", "public/fuga1.jpg"],
    specs: {
      engine: "2.0L Turbocharged",
      horsepower: "255 HP",
      acceleration: "5.8s (0-60)",
      topSpeed: "146 mph",
      fuelEconomy: "31 MPG",
      color: "Polar White",
      transmission: "Automatic",
      drivetrain: "RWD",
    },
    features: ["MBUX System", "Panoramic Sunroof", "Burmester Audio", "LED Lights", "Leather Seats"],
  },
  porsche: {
    name: "Porsche 911",
    year: 2023,
    type: "Sports Car",
    price: "UGX 95M",
    mileage: "5,000 miles",
    images: ["public/1porsche_911.jpg", "public/car-posh.jpg", "public/posh1.jpeg","public/car-porsche.jpg"],
    specs: {
      engine: "3.0L Twin-Turbo",
      horsepower: "443 HP",
      acceleration: "3.5s (0-60)",
      topSpeed: "191 mph",
      fuelEconomy: "19 MPG",
      color: "Carmine Red",
      transmission: "Automatic",
      drivetrain: "AWD",
    },
    features: ["Sport Suspension", "Carbon Brakes", "Bose Audio", "Heated Seats", "Navigation"],
  },
}

// Track current car selection and current image index for each car
let currentCarIndex = 0
const currentImageIndex = {}
const carTypes = Object.keys(carData)

// Initialize image indices for each car
carTypes.forEach((car) => {
  currentImageIndex[car] = 0
})

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  initializeCarButtons()
  initializeForm()
})

// Initialize car selection buttons
function initializeCarButtons() {
  const carButtons = document.querySelectorAll(".car-btn")
  carButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const carType = this.dataset.car
      selectCar(carType)

      // Update active state
      carButtons.forEach((btn) => btn.classList.remove("active"))
      this.classList.add("active")
    })
  })
}

// Select a car and update display
function selectCar(carType) {
  const car = carData[carType]
  if (!car) return

  // Reset image index when selecting a new car
  currentImageIndex[carType] = 0

  // Update 3D viewer with car image
  updateCarViewer(carType)

  // Update car image in details section
  const carImage = document.getElementById("car-image")
  const imagePath = car.images[0]
  carImage.src = imagePath
  carImage.alt = `${car.name} Image`

  // Update details
  const detailsContent = document.getElementById("details-content")
  detailsContent.innerHTML = `
        <div class="mb-3">
            <p class="mb-1"><strong>Model:</strong> ${car.name}</p>
            <p class="mb-1"><strong>Year:</strong> ${car.year}</p>
            <p class="mb-1"><strong>Type:</strong> ${car.type}</p>
            <p class="mb-1"><strong>Price:</strong> <span class="text-warning fw-bold">${car.price}</span></p>
            <p class="mb-3"><strong>Mileage:</strong> ${car.mileage}</p>
        </div>
        <div class="border-top pt-3 mb-3">
            <h6 class="fw-bold text-warning mb-3">Technical Specs</h6>
            <div class="row g-2">
                <div class="col-6">
                    <p class="small mb-1"><strong>Engine:</strong></p>
                    <p class="small text-muted">${car.specs.engine}</p>
                </div>
                <div class="col-6">
                    <p class="small mb-1"><strong>Horsepower:</strong></p>
                    <p class="small text-muted">${car.specs.horsepower}</p>
                </div>
                <div class="col-6">
                    <p class="small mb-1"><strong>0-60:</strong></p>
                    <p class="small text-muted">${car.specs.acceleration}</p>
                </div>
                <div class="col-6">
                    <p class="small mb-1"><strong>Top Speed:</strong></p>
                    <p class="small text-muted">${car.specs.topSpeed}</p>
                </div>
                <div class="col-6">
                    <p class="small mb-1"><strong>Transmission:</strong></p>
                    <p class="small text-muted">${car.specs.transmission}</p>
                </div>
                <div class="col-6">
                    <p class="small mb-1"><strong>Drivetrain:</strong></p>
                    <p class="small text-muted">${car.specs.drivetrain}</p>
                </div>
            </div>
        </div>
        <div class="border-top pt-3">
            <h6 class="fw-bold text-warning mb-2">Features</h6>
            <div class="d-flex flex-wrap gap-1">
                ${car.features.map((feature) => `<span class="badge bg-light text-dark">${feature}</span>`).join("")}
            </div>
        </div>
    `
}

// Update 3D viewer with car image
function updateCarViewer(carType) {
  const container = document.getElementById("canvas-container")
  const colors = {
    tesla: "#E82127",
    bmw: "#1e40af",
    audi: "#c41e3a",
    mercedes: "#E82127",
    porsche: "#a01c1c",
  }

  const gradient = colors[carType] || "#FF8C00"
  container.style.background = `linear-gradient(135deg, ${gradient}33 0%, ${gradient}99 100%)`

  const car = carData[carType]
  const imageIndex = currentImageIndex[carType]
  const carImage = car.images[imageIndex]
  const totalImages = car.images.length

  container.innerHTML = `
        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; color: white; font-weight: bold;">
            <div style="font-size: 120px; margin-bottom: 20px; animation: float 3s ease-in-out infinite; cursor: pointer; transition: transform 0.3s ease; position: relative;" class="car-viewer-image">
                <img src="${carImage}" alt="${car.name}" style="width: 300px; height: 250px; object-fit: cover; border-radius: 15px; box-shadow: 0 10px 40px rgba(0,0,0,0.4); display: block;">
                <div style="position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.6); color: white; padding: 5px 12px; border-radius: 20px; font-size: 12px;">${imageIndex + 1}/${totalImages}</div>
            </div>
            <p style="font-size: 24px; margin: 0;">${car.name}</p>
            <p style="font-size: 14px; margin-top: 10px; opacity: 0.8; cursor: pointer;">Click image to cycle images (${imageIndex + 1}/${totalImages})</p>
        </div>
    `

  const imageContainer = container.querySelector(".car-viewer-image")
  if (imageContainer) {
    imageContainer.addEventListener("click", () => cycleCarImages(carType))
    imageContainer.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05)"
    })
    imageContainer.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)"
    })
  }

  // Add CSS animation
  if (!document.querySelector("#floatAnimation")) {
    const style = document.createElement("style")
    style.id = "floatAnimation"
    style.textContent = `
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
            }
        `
    document.head.appendChild(style)
  }
}

// Cycle through images of current car
function cycleCarImages(carType) {
  const car = carData[carType]
  currentImageIndex[carType] = (currentImageIndex[carType] + 1) % car.images.length
  updateCarViewer(carType)

  // Also update the details section image
  const carImage = document.getElementById("car-image")
  carImage.src = car.images[currentImageIndex[carType]]
}

// Cycle to next car
function cycleToNextCar() {
  currentCarIndex = (currentCarIndex + 1) % carTypes.length
  const nextCarType = carTypes[currentCarIndex]
  selectCar(nextCarType)

  // Update button active state
  const carButtons = document.querySelectorAll(".car-btn")
  carButtons.forEach((btn) => btn.classList.remove("active"))
  const activeButton = document.querySelector(`[data-car="${nextCarType}"]`)
  if (activeButton) {
    activeButton.classList.add("active")
  }
}

// Handle contact form submission
function initializeForm() {
  const form = document.getElementById("contactForm")
  if (form) {
    form.addEventListener("submit", handleFormSubmit)
  }
}

// Handle form submission
function handleFormSubmit(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const data = Object.fromEntries(formData)

  // Validate form
  if (!data.name || !data.email || !data.message) {
    showMessage("Please fill in all required fields.", "danger")
    return
  }

  // Show success message
  showMessage("Thank you for your message! We will get back to you soon.", "success")

  // Reset form
  event.target.reset()
}

// Show message
function showMessage(message, type) {
  const messageDiv = document.getElementById("formMessage")
  if (messageDiv) {
    messageDiv.className = `alert alert-${type}`
    messageDiv.textContent = message
    messageDiv.style.display = "block"

    // Auto-hide after 5 seconds
    setTimeout(() => {
      messageDiv.style.display = "none"
    }, 5000)
  }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  })
})

// Add scroll effect to navbar
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)"
  } else {
    navbar.style.boxShadow = "none"
  }
})
