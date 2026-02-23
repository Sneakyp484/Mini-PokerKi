// Main Entscheidung
function decide() {
    const handInput = document.getElementById("hand").value.trim().split(" ");
    const boardInput = document.getElementById("board").value.trim().split(" ");
    const pot = parseFloat(document.getElementById("pot").value);
    const bet = parseFloat(document.getElementById("bet").value);

    const handStrength = evaluateHand([...handInput, ...boardInput]);
    const potOdds = bet / (pot + bet);

    let decision;
    if (handStrength < potOdds) {
        decision = "FOLD ❌";
    } else if (handStrength > potOdds * 1.5) {
        decision = "RAISE 🔼";
    } else {
        decision = "CALL ✅";
    }

    document.getElementById("result").innerText =
        `Empfehlung: ${decision}\nHandstärke: ${handStrength.toFixed(2)} | Pot Odds: ${potOdds.toFixed(2)}`;
}

// Sehr einfache Heuristik für Texas Hold'em Handbewertung
function evaluateHand(cards) {
    // Kartenwerte: 2-14 (2-10, J=11, Q=12, K=13, A=14)
    const values = cards.map(c => {
        const rank = c[0].toUpperCase();
        if (rank === 'A') return 14;
        if (rank === 'K') return 13;
        if (rank === 'Q') return 12;
        if (rank === 'J') return 11;
        return parseInt(rank);
    });

    // Count pairs
    const counts = {};
    values.forEach(v => counts[v] = (counts[v] || 0) + 1);

    let score = 0;

    const pairs = Object.values(counts).filter(c => c === 2).length;
    const trips = Object.values(counts).filter(c => c === 3).length;
    const quads = Object.values(counts).filter(c => c === 4).length;

    if (quads) score = 0.9;       // Four of a kind
    else if (trips && pairs) score = 0.8; // Full house
    else if (trips) score = 0.7;  // Three of a kind
    else if (pairs >= 2) score = 0.6; // Two pair
    else if (pairs === 1) score = 0.5; // One pair
    else score = Math.max(...values)/14 * 0.4; // High card scaling 0-0.4

    return score;
}