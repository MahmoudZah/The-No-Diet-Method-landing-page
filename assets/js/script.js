
        function calculateMacros() {
            // Get input values
            const age = parseFloat(document.getElementById('age').value);
            const weight = parseFloat(document.getElementById('weight').value);
            const height = parseFloat(document.getElementById('height').value);
            const activity = parseFloat(document.getElementById('activity').value);
            const goal = document.getElementById('goal').value;

            // Validation
            if (!age || !weight || !height || !activity || !goal) {
                alert('Please fill in all fields to calculate your macros.');
                return;
            }

            if (age < 18 || age > 80) {
                alert('Please enter an age between 18 and 80.');
                return;
            }

            if (weight < 90 || weight > 300) {
                alert('Please enter a weight between 90 and 300 lbs.');
                return;
            }

            if (height < 48 || height > 84) {
                alert('Please enter a height between 48 and 84 inches.');
                return;
            }

            // Calculate BMR using Mifflin-St Jeor Equation (for women)
            const bmr = (10 * (weight * 0.453592)) + (6.25 * (height * 2.54)) - (5 * age) - 161;
            
            // Calculate TDEE
            const tdee = bmr * activity;
            
            let calories;
            let proteinMultiplier;

            // Adjust calories based on goal
            switch(goal) {
                case 'deficit':
                    calories = Math.round(tdee * 0.8); // 20% deficit
                    proteinMultiplier = 1.0; // 1g per lb for fat loss
                    break;
                case 'recomp':
                    calories = Math.round(tdee * 0.95); // Small deficit
                    proteinMultiplier = 1.0; // 1g per lb for recomp
                    break;
                case 'surplus':
                    calories = Math.round(tdee * 1.1); // 10% surplus
                    proteinMultiplier = 0.8; // 0.8g per lb for muscle gain
                    break;
                default:
                    calories = Math.round(tdee);
                    proteinMultiplier = 1.0;
            }

            // Calculate macros using Layne Norton's approach
            const protein = Math.round(weight * proteinMultiplier);
            const proteinCals = protein * 4;
            
            // Fat: 0.3-0.4g per lb body weight
            const fat = Math.round(weight * 0.35);
            const fatCals = fat * 9;
            
            // Remaining calories from carbs
            const remainingCals = calories - proteinCals - fatCals;
            const carbs = Math.round(remainingCals / 4);

            // Display results
            document.getElementById('calories').textContent = calories;
            document.getElementById('protein').textContent = protein + 'g';
            document.getElementById('carbs').textContent = carbs + 'g';
            document.getElementById('fat').textContent = fat + 'g';
            
            // Show results section
            document.getElementById('results').style.display = 'block';
            
            // Scroll to results
            document.getElementById('results').scrollIntoView({ 
                behavior: 'smooth',
                block: 'center'
            });
        }

        // Add enter key support for calculator
        document.addEventListener('DOMContentLoaded', function() {
            const inputs = document.querySelectorAll('#age, #weight, #height');
            inputs.forEach(input => {
                input.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        calculateMacros();
                    }
                });
            });
        });