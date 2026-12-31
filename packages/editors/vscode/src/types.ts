import type * as vscode from 'vscode';

export type FontStyle = 'bold' | 'italic';

export interface Customizer {
	name: string;
	/**
	 * Applies this customizer to every theme by mutating `theme.content`. The `name` identifies
	 * this customizer in `theme.content`, as `customizer.<name>`.
	 */
	run(themes: ThemeData[], name: string): void;
}

/** Token rule in a VS Code color-theme JSON file. */
export interface TokenColorRule {
	name?: string;
	scope?: string | string[];
	settings: {
		fontStyle?: FontStyle;
		[key: string]: unknown;
	};
}

export interface ThemeDocument {
	tokenColors?: TokenColorRule[];
	[key: string]: unknown;
}

export interface ThemeData {
	content: ThemeDocument;
	uriPath: vscode.Uri;
}
