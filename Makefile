.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara2013 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara2013 demo
grafico:
	./bin/ara2013 grafico assets/grafico.svg
serve:
	./bin/ara2013 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara2013 grafico /tmp/ara2013-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2013-grafico-check.svg
	./bin/ara2013 demo > /dev/null
	./bin/ara2013 ops exemplo/cenario.json > /dev/null
clean:
	rm -rf target __pycache__ tools/__pycache__ bin/.ara2013-bin
