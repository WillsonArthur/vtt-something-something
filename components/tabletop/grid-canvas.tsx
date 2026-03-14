"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GridConfig, MapToken } from "@/types";

interface GridCanvasProps {
	gridConfig: GridConfig;
	tokens: MapToken[];
	selectedTokenIds: string[];
	isDm: boolean;
	canMoveToken: (ownerId: string) => boolean;
	onMoveToken: (tokenId: string, x: number, y: number) => void;
	onSelectToken: (tokenId: string) => void;
	onRemoveToken: (tokenId: string) => void;
	canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

interface DragState {
	tokenId: string;
	offsetX: number;
	offsetY: number;
	currentX: number;
	currentY: number;
}

const GRID_LINE_COLOR = "rgba(255, 255, 255, 0.08)";
const GRID_LINE_COLOR_STRONG = "rgba(255, 255, 255, 0.15)";
const SELECTION_COLOR = "#facc15";
const TOKEN_LABEL_FONT = "11px sans-serif";

function drawGrid(
	ctx: CanvasRenderingContext2D,
	config: GridConfig,
	bgImage: HTMLImageElement | null,
) {
	const { width, height, cellSize } = config;
	const canvasW = width * cellSize;
	const canvasH = height * cellSize;

	ctx.clearRect(0, 0, canvasW, canvasH);

	// Background
	ctx.fillStyle = "#1a1a1a";
	ctx.fillRect(0, 0, canvasW, canvasH);

	if (bgImage) {
		ctx.globalAlpha = 0.7;
		ctx.drawImage(bgImage, 0, 0, canvasW, canvasH);
		ctx.globalAlpha = 1;
	}

	// Grid lines
	for (let x = 0; x <= width; x++) {
		ctx.strokeStyle = x % 5 === 0 ? GRID_LINE_COLOR_STRONG : GRID_LINE_COLOR;
		ctx.lineWidth = x % 5 === 0 ? 1 : 0.5;
		ctx.beginPath();
		ctx.moveTo(x * cellSize, 0);
		ctx.lineTo(x * cellSize, canvasH);
		ctx.stroke();
	}

	for (let y = 0; y <= height; y++) {
		ctx.strokeStyle = y % 5 === 0 ? GRID_LINE_COLOR_STRONG : GRID_LINE_COLOR;
		ctx.lineWidth = y % 5 === 0 ? 1 : 0.5;
		ctx.beginPath();
		ctx.moveTo(0, y * cellSize);
		ctx.lineTo(canvasW, y * cellSize);
		ctx.stroke();
	}
}

function drawToken(
	ctx: CanvasRenderingContext2D,
	token: MapToken,
	cellSize: number,
	isSelected: boolean,
	loadedImages: Map<string, HTMLImageElement>,
) {
	const cx = token.x * cellSize + (cellSize * token.size) / 2;
	const cy = token.y * cellSize + (cellSize * token.size) / 2;
	const radius = (cellSize * token.size) / 2 - 3;

	// Selection ring
	if (isSelected) {
		ctx.beginPath();
		ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
		ctx.strokeStyle = SELECTION_COLOR;
		ctx.lineWidth = 3;
		ctx.stroke();
	}

	// Token image or color circle
	const img = token.imageUrl ? loadedImages.get(token.imageUrl) : null;
	if (img) {
		ctx.save();
		ctx.beginPath();
		ctx.arc(cx, cy, radius, 0, Math.PI * 2);
		ctx.clip();
		ctx.drawImage(img, cx - radius, cy - radius, radius * 2, radius * 2);
		ctx.restore();

		// Border
		ctx.beginPath();
		ctx.arc(cx, cy, radius, 0, Math.PI * 2);
		ctx.strokeStyle = token.color;
		ctx.lineWidth = 2;
		ctx.stroke();
	} else {
		ctx.beginPath();
		ctx.arc(cx, cy, radius, 0, Math.PI * 2);
		ctx.fillStyle = token.color;
		ctx.fill();
		ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
		ctx.lineWidth = 2;
		ctx.stroke();

		// Initial letter
		ctx.fillStyle = "#fff";
		ctx.font = `bold ${Math.round(cellSize * 0.4)}px sans-serif`;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillText(token.name.charAt(0).toUpperCase(), cx, cy);
	}

	// NPC indicator
	if (token.isNpc) {
		ctx.fillStyle = "#ef4444";
		ctx.beginPath();
		ctx.arc(
			token.x * cellSize + cellSize * token.size - 6,
			token.y * cellSize + 6,
			5,
			0,
			Math.PI * 2,
		);
		ctx.fill();
	}

	// Label below
	ctx.fillStyle = "#fff";
	ctx.font = TOKEN_LABEL_FONT;
	ctx.textAlign = "center";
	ctx.textBaseline = "top";
	ctx.fillText(
		token.name,
		cx,
		token.y * cellSize + cellSize * token.size + 2,
		cellSize * token.size + 10,
	);
}

function getTokenAtPosition(
	tokens: MapToken[],
	x: number,
	y: number,
	cellSize: number,
): MapToken | null {
	// Reverse order so topmost token is found first
	for (let i = tokens.length - 1; i >= 0; i--) {
		const t = tokens[i];
		const cx = t.x * cellSize + (cellSize * t.size) / 2;
		const cy = t.y * cellSize + (cellSize * t.size) / 2;
		const radius = (cellSize * t.size) / 2;
		const dx = x - cx;
		const dy = y - cy;
		if (dx * dx + dy * dy <= radius * radius) {
			return t;
		}
	}
	return null;
}

export function GridCanvas({
	gridConfig,
	tokens,
	selectedTokenIds,
	isDm,
	canMoveToken,
	onMoveToken,
	onSelectToken,
	onRemoveToken,
	canvasRef,
}: GridCanvasProps) {
	const dragRef = useRef<DragState | null>(null);
	const [loadedImages, setLoadedImages] = useState<
		Map<string, HTMLImageElement>
	>(new Map());
	const bgImageRef = useRef<HTMLImageElement | null>(null);
	const animFrameRef = useRef<number>(0);

	// Load background image
	useEffect(() => {
		if (!gridConfig.backgroundImageUrl) {
			bgImageRef.current = null;
			return;
		}
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => {
			bgImageRef.current = img;
		};
		img.src = gridConfig.backgroundImageUrl;
	}, [gridConfig.backgroundImageUrl]);

	// Load token images
	useEffect(() => {
		const urls = tokens
			.map((t) => t.imageUrl)
			.filter((url): url is string => Boolean(url));
		const unique = [...new Set(urls)];

		for (const url of unique) {
			if (loadedImages.has(url)) continue;
			const img = new Image();
			img.crossOrigin = "anonymous";
			img.onload = () => {
				setLoadedImages((prev) => {
					const next = new Map(prev);
					next.set(url, img);
					return next;
				});
			};
			img.src = url;
		}
	}, [tokens, loadedImages]);

	// Draw
	const draw = useCallback(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		drawGrid(ctx, gridConfig, bgImageRef.current);

		// Draw non-dragged tokens
		const dragId = dragRef.current?.tokenId;
		for (const token of tokens) {
			if (token.id === dragId) continue;
			const isSelected = selectedTokenIds.includes(token.id);
			drawToken(ctx, token, gridConfig.cellSize, isSelected, loadedImages);
		}

		// Draw dragged token at drag position
		if (dragRef.current) {
			const token = tokens.find((t) => t.id === dragRef.current?.tokenId);
			if (token) {
				const dragToken = {
					...token,
					x: dragRef.current.currentX / gridConfig.cellSize,
					y: dragRef.current.currentY / gridConfig.cellSize,
				};
				const isSelected = selectedTokenIds.includes(token.id);
				drawToken(
					ctx,
					dragToken,
					gridConfig.cellSize,
					isSelected,
					loadedImages,
				);
			}
		}
	}, [gridConfig, tokens, selectedTokenIds, loadedImages, canvasRef]);

	useEffect(() => {
		draw();
	}, [draw]);

	function getCanvasCoords(e: React.MouseEvent<HTMLCanvasElement>) {
		const canvas = canvasRef.current;
		if (!canvas) return { x: 0, y: 0 };
		const rect = canvas.getBoundingClientRect();
		const scaleX = canvas.width / rect.width;
		const scaleY = canvas.height / rect.height;
		return {
			x: (e.clientX - rect.left) * scaleX,
			y: (e.clientY - rect.top) * scaleY,
		};
	}

	function handleMouseDown(e: React.MouseEvent<HTMLCanvasElement>) {
		const { x, y } = getCanvasCoords(e);
		const token = getTokenAtPosition(tokens, x, y, gridConfig.cellSize);

		if (!token) return;

		// Right-click to remove (DM only)
		if (e.button === 2 && isDm) {
			e.preventDefault();
			onRemoveToken(token.id);
			return;
		}

		if (!canMoveToken(token.ownerId)) return;

		const tokenPixelX = token.x * gridConfig.cellSize;
		const tokenPixelY = token.y * gridConfig.cellSize;

		dragRef.current = {
			tokenId: token.id,
			offsetX: x - tokenPixelX,
			offsetY: y - tokenPixelY,
			currentX: tokenPixelX,
			currentY: tokenPixelY,
		};
	}

	function handleMouseMove(e: React.MouseEvent<HTMLCanvasElement>) {
		if (!dragRef.current) return;

		const { x, y } = getCanvasCoords(e);
		dragRef.current.currentX = x - dragRef.current.offsetX;
		dragRef.current.currentY = y - dragRef.current.offsetY;

		cancelAnimationFrame(animFrameRef.current);
		animFrameRef.current = requestAnimationFrame(draw);
	}

	function handleMouseUp() {
		if (!dragRef.current) return;

		const { cellSize, width, height } = gridConfig;
		const snappedX = Math.max(
			0,
			Math.min(width - 1, Math.round(dragRef.current.currentX / cellSize)),
		);
		const snappedY = Math.max(
			0,
			Math.min(height - 1, Math.round(dragRef.current.currentY / cellSize)),
		);

		onMoveToken(dragRef.current.tokenId, snappedX, snappedY);
		dragRef.current = null;
		draw();
	}

	function handleClick(e: React.MouseEvent<HTMLCanvasElement>) {
		if (!isDm) return;

		const { x, y } = getCanvasCoords(e);
		const token = getTokenAtPosition(tokens, x, y, gridConfig.cellSize);
		if (token) {
			onSelectToken(token.id);
		}
	}

	function handleContextMenu(e: React.MouseEvent<HTMLCanvasElement>) {
		e.preventDefault();
	}

	const canvasWidth = gridConfig.width * gridConfig.cellSize;
	const canvasHeight = gridConfig.height * gridConfig.cellSize;

	return (
		<div className="overflow-auto rounded-lg border border-border">
			<canvas
				ref={canvasRef}
				width={canvasWidth}
				height={canvasHeight}
				className="block cursor-crosshair"
				style={{ maxWidth: "100%", height: "auto" }}
				onMouseDown={handleMouseDown}
				onMouseMove={handleMouseMove}
				onMouseUp={handleMouseUp}
				onMouseLeave={handleMouseUp}
				onClick={handleClick}
				onContextMenu={handleContextMenu}
			/>
		</div>
	);
}
