let price = 0;
let selectedSeats = [];

document.addEventListener("DOMContentLoaded", () => {
    const seats = document.querySelectorAll(".seats");

    seats.forEach(seat => {
        seat.addEventListener("click", () => {

            const seatId = seat.id.toUpperCase();
            const isSelected = seat.classList.contains("bg-green-500");


            if (isSelected) {
                seat.classList.remove("bg-green-500", "text-white", "font-bold");

                const index = selectedSeats.indexOf(seatId);
                if (index > -1) {
                    selectedSeats.splice(index, 1);
                    for (let i = 0; i < 4; i++) {
                        let row = document.getElementById(String(i + 1));
                        row.innerText = "";
                        let c2 = document.querySelectorAll(`.row${i + 1}`);

                        c2.forEach(element => {
                            element.classList.add('hidden');
                        });
                    }

                    for (let i = 0; i < selectedSeats.length; i++) {
                        let row = document.getElementById(String(i + 1));
                        row.innerText = selectedSeats[i];

                        let c2 = document.querySelectorAll(`.row${i + 1}`);

                        c2.forEach(element => {
                            element.classList.remove('hidden');
                        });
                    }
                }

                price = selectedSeats.length * 550;
                document.getElementById("totalPrice").innerText = price;
                document.getElementById("grandPrice").innerText = price;

                document.getElementById("seatLeft").innerText = 40 - selectedSeats.length;
                return;
            }


            if (selectedSeats.length >= 4) {
                alert("You can only select 4 seats.");
                return;
            }

            seat.classList.add("bg-green-500", "text-white", "font-bold");
            selectedSeats.push(seatId);

            price = selectedSeats.length * 550;
            document.getElementById("totalPrice").innerText = price;
            document.getElementById("grandPrice").innerText = price;
            document.getElementById("seatLeft").innerText = 40 - selectedSeats.length;

            const size = selectedSeats.length;
            const row = document.getElementById(String(size));
            row.innerText = seatId;
            let c2 = document.querySelectorAll(`.row${size}`);

            c2.forEach(element => {
                element.classList.remove('hidden');
            });

        });
    });
});


const couponbtn = document.getElementById("couponGain");

couponbtn.addEventListener("click", () => {
    if (selectedSeats.length == 0) {
        alert("Please Select a Seat");
        return;
    }

    let basePrice = selectedSeats.length * 550;

    const st = document.getElementById("coupon").value.trim();

    if (st === "new15") {
        basePrice -= basePrice * 0.15;
    }
    else if (st === "couple20") {
        basePrice -= basePrice * 0.20;
    }
    else {
        alert("Invalid coupon");
        return;
    }
    document.getElementById("grandPrice").innerText = basePrice;
});


document.getElementById("buyBtn").addEventListener("click", () => {

    document.getElementById("bookingSection").scrollIntoView({ behavior: "smooth", block: "start" });
});



const name = document.getElementById("name");
const num = document.getElementById("number");

if (num != "" && num != "") {

    document.getElementById("next").addEventListener("click", () => {
        const home = document.getElementById("home");
        home.classList.add("hidden");
        const purchased = document.getElementById("purchased");
        purchased.classList.remove("hidden");

    }
    )
}

document.getElementById("continue").addEventListener("click", () => {
    const purchased = document.getElementById("purchased");
    purchased.classList.add("hidden");
    const home = document.getElementById("home");
    home.classList.remove("hidden");

    location.reload();

});