# Playwright over CDP example

This is a simple Playwright test setup example which uses CDP (Chrome DevTools Protocol) to connect to a page that is already running in a web view (or browser).

## Motivation

This was setup specifically for testing a web view based desktop app created with Tauri 2 on Windows.

This works when the Tauri 2 app enables CDP for the Edge WebView2 by setting `--remote-debugging-port=9222` via the [additionalBrowserArgs](https://v2.tauri.app/reference/config/#additionalbrowserargs) option (or via `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS` environment variable).

## Prerequisites

This repo is using `pnpm` but `npm` should also work. If you want to use npm instead, just replace the pnpm commands for npm alternatives (e.g. `pnpm test` -> `npm test`).

## Testing

You must first make sure that the target application (for example a Tauri 2 application on Windows) is running and has CDP enabled.

### Prepare dependencies

```shell
pnpm install
```

### Run the tests

```shell
pnpm test
```

## Target app example

See [tauri-cdp](https://github.com/Haprog/tauri-cdp) for an example Tauri 2 app that exposes CDP in debug builds and can be tested with this Playwright setup.

The example tests in this repository should pass when this app example is running (with debug build).

## Links

- https://playwright.dev/docs/webview2 - More information about WebView2 testing with Playwright (and a bit more advanced Playwright setup example)