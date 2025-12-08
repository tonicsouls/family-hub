"use client";

import { useState } from "react";
import { Chess } from "chess.js";
import { Chessboard } from "react-chessboard";

export default function ChessGame() {
    const [game, setGame] = useState(new Chess());
    const [status, setStatus] = useState("");

    // Cast Chessboard to any to avoid strict type checking issues during build
    // This allows us to use the library without fighting the type definitions for now
    const ChessboardComponent: any = Chessboard;

    function onDrop(sourceSquare: any, targetSquare: any) {
        try {
            const move = game.move({
                from: sourceSquare,
                to: targetSquare,
                promotion: "q", // always promote to queen for simplicity
            });

            if (move === null) return false;

            setGame(new Chess(game.fen()));
            updateStatus();
            return true;
        } catch (e) {
            return false;
        }
    }

    function updateStatus() {
        if (game.isCheckmate()) {
            setStatus(`Checkmate! ${game.turn() === 'w' ? 'Black' : 'White'} wins!`);
        } else if (game.isDraw()) {
            setStatus("Draw!");
        } else if (game.isCheck()) {
            setStatus(`Check! ${game.turn() === 'w' ? 'White' : 'Black'}'s turn.`);
        } else {
            setStatus(`${game.turn() === 'w' ? 'White' : 'Black'}'s turn`);
        }
    }

    function resetGame() {
        setGame(new Chess());
        setStatus("White's turn");
    }

    return (
        <div className="bg-white dark:bg-[#111418] p-6 rounded-xl shadow-lg flex flex-col items-center border border-white/10">
            <div className="mb-4 flex justify-between w-full items-center">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">♟️ Family Chess Arena</h3>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                    {status || "White's turn"}
                </span>
            </div>

            <div className="w-full max-w-[400px] aspect-square">
                <ChessboardComponent position={game.fen()} onPieceDrop={onDrop} />
            </div>

            <div className="mt-6 flex gap-4">
                <button
                    onClick={resetGame}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-700 font-bold transition"
                >
                    Reset Board
                </button>
            </div>
        </div>
    );
}
