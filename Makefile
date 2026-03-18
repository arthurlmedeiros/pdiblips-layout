.PHONY: lint build test

lint:
	cd ../.. && npm run lint -- --filter=layout

build:
	cd ../.. && npm run build

test:
	cd ../.. && npm test -- --filter=layout
