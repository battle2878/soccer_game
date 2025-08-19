import React, { useState, useEffect } from 'react';
import './css/field.css'; // Import the CSS file

const SoccerGame = () => {
    const [gameDimensions, setGameDimensions] = useState({ width: 800, height: 500 });
    const [playerPos, setPlayerPos] = useState({ x: 100, y: 235 });
    const [ballPos, setBallPos] = useState({ x: 150, y: 240 });
    const [score, setScore] = useState(0);
    const [showGoalMessage, setShowGoalMessage] = useState(false);

    // Handles window resizing to update game dimensions
    useEffect(() => {
        const updateDimensions = () => {
            const container = document.querySelector('.game-container');
            if (container) {
                setGameDimensions({ width: container.offsetWidth, height: container.offsetHeight });
            }
        };
        window.addEventListener('resize', updateDimensions);
        updateDimensions(); // Initial dimensions
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    // Handles keyboard controls
    useEffect(() => {
        const handleKeyDown = (event) => {
            let newPos = { ...playerPos };
            const moveSpeed = 20;

            switch (event.key) {
                case 'ArrowUp':
                    newPos.y = Math.max(15, playerPos.y - moveSpeed);
                    break;
                case 'ArrowDown':
                    newPos.y = Math.min(gameDimensions.height - 35, playerPos.y + moveSpeed);
                    break;
                case 'ArrowLeft':
                    newPos.x = Math.max(15, playerPos.x - moveSpeed);
                    break;
                case 'ArrowRight':
                    newPos.x = Math.min(gameDimensions.width - 35, playerPos.x + moveSpeed);
                    break;
                case ' ':
                    event.preventDefault();
                    kickBall();
                    return;
                default:
                    return;
            }
            setPlayerPos(newPos);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [playerPos, gameDimensions]);

    const movePlayer = (direction) => {
        let newPos = { ...playerPos };
        const moveSpeed = 20;

        switch (direction) {
            case 'up':
                newPos.y = Math.max(15, playerPos.y - moveSpeed);
                break;
            case 'down':
                newPos.y = Math.min(gameDimensions.height - 35, playerPos.y + moveSpeed);
                break;
            case 'left':
                newPos.x = Math.max(15, playerPos.x - moveSpeed);
                break;
            case 'right':
                newPos.x = Math.min(gameDimensions.width - 35, playerPos.x + moveSpeed);
                break;
            default:
                return;
        }
        setPlayerPos(newPos);
    };

    const kickBall = () => {
        const distanceX = ballPos.x - playerPos.x;
        const distanceY = ballPos.y - playerPos.y;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

        if (distance < 40) {
            const kickPower = 80;
            const directionX = distanceX / distance;
            const directionY = distanceY / distance;

            const newBallX = Math.max(10, Math.min(gameDimensions.width - 25, ballPos.x + directionX * kickPower));
            const newBallY = Math.max(10, Math.min(gameDimensions.height - 25, ballPos.y + directionY * kickPower));

            setBallPos({ x: newBallX, y: newBallY });
            checkGoal(newBallX, newBallY);
        }
    };

    const checkGoal = (x, y) => {
        const goalTop = gameDimensions.height / 2 - 50;
        const goalBottom = gameDimensions.height / 2 + 50;

        if (x > gameDimensions.width - 70 && y > goalTop && y < goalBottom) {
            setScore(prevScore => prevScore + 1);
            setShowGoalMessage(true);
            setTimeout(() => {
                setShowGoalMessage(false);
                resetBall();
            }, 2000);
        }
    };

    const resetBall = () => {
        setTimeout(() => {
            setBallPos({
                x: gameDimensions.width / 2 - 7.5,
                y: gameDimensions.height / 2 - 7.5
            });
        }, 2000);
    };

    return (
		<div>
        <div className="game-container">
            <div className="field">
                <div className="center-line"></div>
                <div className="center-circle"></div>
                <div className="goal left"></div>
                <div className="goal right"></div>
                <div
                    className="player"
                    style={{ left: playerPos.x, top: playerPos.y }}
                ></div>
                <div
                    className="ball"
                    style={{ left: ballPos.x, top: ballPos.y }}
                ></div>
                {showGoalMessage && (
                    <div className="goal-message">GOAL! ⚽</div>
                )}
                <div className="score-board">
                    <div className="score">Goals: <span id="score">{score}</span></div>
                </div>
            </div>
            
        </div>
		<div className="controls">
                <h3>Use arrow keys or buttons to move</h3>
                <div className="control-buttons">
                    <div></div>
                    <button className="control-btn" onClick={() => movePlayer('up')}>↑</button>
                    <div></div>
                    <button className="control-btn" onClick={() => movePlayer('left')}>←</button>
                    <button className="control-btn" onClick={() => movePlayer('down')}>↓</button>
                    <button className="control-btn" onClick={() => movePlayer('right')}>→</button>
                </div>
                <button className="kick-btn" onClick={kickBall}>KICK BALL ⚽</button>
            </div>
		</div>
    );
};

export default SoccerGame;