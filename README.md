# Enterprise k6 Performance Testing

A performance testing portfolio project built with k6
and a local Node.js/Express mock enterprise API.

## Business Scenarios

- Bulk record imports that trigger business rules
- Individual record updates that trigger multiple rules

## Prerequisites

- Node.js
- npm
- k6

## Installation

    npm --prefix app ci

## Start the API

    npm --prefix app start

## Run the smoke test

    k6 run tests/smoke.js