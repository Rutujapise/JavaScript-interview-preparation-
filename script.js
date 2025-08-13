// 1. Prime Number Checker
      function checkPrime() {
        const num = parseInt(document.getElementById("primeInput").value);
        let isPrime = true;
        if (num <= 1) isPrime = false;
        for (let i = 2; i < num; i++) {
          if (num % i === 0) {
            isPrime = false;
            break;
          }
        }
        document.getElementById("primeResult").textContent =
          isPrime ? `${num} is a prime number.` : `${num} is not a prime number.`;
      }