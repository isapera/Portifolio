function createLists(lists, attributes, pesquisas) {
    window.lists = [...lists];
    window.pselected = [];
    window.podeir = [];
    window.attributes = attributes;
    window.pesquisas = [...pesquisas];
    window.color_selected = 'var(--sideyellow)';
    window.pstate = [];

    for (let list = 0; list < lists.length; list++) {
        window.pselected.push(-1);
        window.lists[list] = sortWords(sortWordsByNumber(window.lists[list], attributes[list]), attributes[list]);
        window.podeir.push(true);
    }

    startEngine();
}

function startEngine() {
    for (let s = 0; s < window.lists.length; s++) {
        window.pstate.push([]);
        window.lists[s] = sortWords(sortWordsByNumber(window.lists[s], window.attributes[s]), window.attributes[s]);
        search(window.lists[s], window.attributes[s], s, window.pesquisas[s]);
    }
}

function search(opcoes, titleProperty, searcherIndex, pesquisa) {
    let subjects = [...opcoes];
    window.results = [];
    window.pstate[searcherIndex] = [];
    window.pselected[searcherIndex] = -1;

    for (let n = 0; n < subjects.length; n++) {
        let index_found = subjects[n][titleProperty].search(new RegExp(pesquisa, 'gi'));
        subjects[n].index_found = index_found > -1 ? index_found : 1000;
    }

    subjects = sortob(subjects, 'index_found');
    let pesquise = pesquisa.toLowerCase();

    if (pesquise.length !== 0) {
        for (let n = 0; n < subjects.length; n++) {
            if (subjects[n][titleProperty].search(new RegExp(`(?<=^)${pesquise}`, 'gi')) !== -1) {
                window.results.push(subjects[n]);
                subjects[n].innertext = searchInnertext(subjects[n][titleProperty], pesquise, '(?<=^)');
            }
        }

        for (let n = 0; n < subjects.length; n++) {
            if (
                subjects[n][titleProperty].search(new RegExp(`(?<=^)${pesquise}`, 'gi')) === -1 &&
                subjects[n][titleProperty].search(new RegExp(`(?<!([a-z]|[ãáàâéêóõôíúç]))${pesquise}`, 'gi')) !== -1
            ) {
                window.results.push(subjects[n]);
                subjects[n].innertext = searchInnertext(subjects[n][titleProperty], pesquise, '(?<!([a-z]|[ãáàâéêóõôíúç]))');
            }
        }

        for (let n = 0; n < subjects.length; n++) {
            if (
                subjects[n][titleProperty].search(new RegExp(`(?<=^)${pesquise}`, 'gi')) === -1 &&
                subjects[n][titleProperty].search(new RegExp(`(?<!([a-z]|[ãáàâéêóõôíúç]))${pesquise}`, 'gi')) === -1 &&
                subjects[n][titleProperty].search(new RegExp(pesquise, 'gi')) !== -1
            ) {
                window.results.push(subjects[n]);
                subjects[n].innertext = searchInnertext(subjects[n][titleProperty], pesquise, '');
            }
        }
    }
}

function sortWords(palavrasPrimitivas, s) {
    const alfabeto = ['a','á','à','ã','â','b','c','ç','d','e','é','ê','f','g','h','i','í','j','k','l','m','n','o','ó','õ','ô','p','q','r','s','t','u','ú','v','w','x','y','z'];
    let palavrasNumericas = [];
    let posicaoPalavras = [];

    for (let palavra = 0; palavra < palavrasPrimitivas.length; palavra++) {
        let word = palavrasPrimitivas[palavra][s].toLowerCase();
        let neword = '';
        for (let car = 0; car < word.length; car++) {
            if (word[car] !== ' ') {
                neword += word[car];
            }
        }
        let wordToNumber = '';
        for (let letra = 0; letra < neword.length; letra++) {
            if (letra !== neword.length - 1) {
                wordToNumber += `${alfabeto.indexOf(neword[letra])}.`;
            } else {
                wordToNumber += `${alfabeto.indexOf(neword[letra])}`;
            }
        }
        palavrasNumericas.push(wordToNumber);
        posicaoPalavras.push(palavra);
    }

    for (let pNumber = 0; pNumber < palavrasNumericas.length; pNumber++) {
        let stop = false;
        for (let n = 0; stop === false && n < pNumber; n++) {
            if (n !== pNumber) {
                let palavraAnalisar = [];
                let numint = '';
                for (let num = 0; num < palavrasNumericas[n].length; num++) {
                    if (palavrasNumericas[n][num] === '.') {
                        palavraAnalisar.push(numint);
                        numint = '';
                    } else if (num === palavrasNumericas[n].length - 1) {
                        numint += `${palavrasNumericas[n][num]}`;
                        palavraAnalisar.push(numint);
                    } else {
                        numint += `${palavrasNumericas[n][num]}`;
                    }
                }

                let palavraOrigin = [];
                numint = '';
                for (let num = 0; num < palavrasNumericas[pNumber].length; num++) {
                    if (palavrasNumericas[pNumber][num] === '.') {
                        palavraOrigin.push(numint);
                        numint = '';
                    } else if (num === palavrasNumericas[pNumber].length - 1) {
                        numint += `${palavrasNumericas[pNumber][num]}`;
                        palavraOrigin.push(numint);
                    } else {
                        numint += `${palavrasNumericas[pNumber][num]}`;
                    }
                }

                let limite = Math.min(palavraOrigin.length, palavraAnalisar.length);
                let pare = false;
                for (let numb = 0; numb < limite && pare === false; numb++) {
                    if (Number(palavraAnalisar[numb]) < Number(palavraOrigin[numb])) {
                        pare = true;
                    } else if (Number(palavraAnalisar[numb]) > Number(palavraOrigin[numb])) {
                        pare = true;
                        stop = true;
                        let palavraSubir = palavrasNumericas[pNumber];
                        let wordposition = posicaoPalavras[pNumber];
                        for (let posicao = pNumber; posicao > n; posicao--) {
                            palavrasNumericas[posicao] = palavrasNumericas[posicao - 1];
                            posicaoPalavras[posicao] = posicaoPalavras[posicao - 1];
                        }
                        palavrasNumericas[n] = palavraSubir;
                        posicaoPalavras[n] = wordposition;
                    }
                }
            }
        }
    }

    let newlista = [];
    for (let p = 0; p < palavrasNumericas.length; p++) {
        newlista.push(palavrasPrimitivas[posicaoPalavras[p]]);
    }

    return newlista;
}

function sortob(n, pam, pim) {
    let maiorparamenor = [];
    let posicoesnumeros = [];
    let yposition = n;

    for (let idx = 0; idx < yposition.length; idx++) {
        maiorparamenor[idx] = {};
        yposition[idx].original_index = Number(idx);
        posicoesnumeros.push(-1);
        maiorparamenor[idx][pam] = Number.MAX_SAFE_INTEGER;
    }

    for (let item = 0; item < yposition.length; item++) {
        let dn = 0;
        for (let volume = 0; volume < yposition.length; volume++) {
            if (dn === 0) {
                if (
                    yposition[item][pam] < maiorparamenor[volume][pam] ||
                    (yposition[item][pam] === maiorparamenor[volume][pam] && yposition[item][pim] < maiorparamenor[volume][pim])
                ) {
                    let itens = yposition.length - (Number(volume) + 1);
                    let leng = yposition.length;

                    for (let c = 0; c < itens; c++) {
                        maiorparamenor[Number(leng) - 1] = maiorparamenor[Number(leng) - 2];
                        posicoesnumeros[Number(leng) - 1] = posicoesnumeros[Number(leng) - 2];
                        leng--;
                    }
                    maiorparamenor[volume] = yposition[item];
                    posicoesnumeros[volume] = Number(item);
                    dn = 10;
                }
            }
        }
    }
    return maiorparamenor;
}

function sortWordsByNumber(palavrasPrimitivas, s) {
    for (let palavra = 0; palavra < palavrasPrimitivas.length; palavra++) {
        let word = palavrasPrimitivas[palavra][s] + ' ';
        let break_word = '';
        let words_number = 0;
        let word_right_spaced = '';

        for (let car = 0; car < word.length; car++) {
            if (word[car] !== ' ') {
                if (break_word === '') {
                    words_number += 1;
                }
                break_word += word[car];
            } else {
                if (break_word !== '') {
                    if (word_right_spaced !== '') {
                        word_right_spaced += ' ';
                    }
                    word_right_spaced += break_word;
                }
                break_word = '';
            }
        }
        palavrasPrimitivas[palavra].words_number = words_number;
        palavrasPrimitivas[palavra][s] = word_right_spaced;
    }

    return sortob(palavrasPrimitivas, 'words_number');
}

function searchInnertext(text, busca, search_regex) {
    let text_changed = text.replace(new RegExp(`${search_regex}${busca}`, 'gi'), `/${busca}`);
    let indexes = [];
    let innertext = '';
    let countindex = 0;

    for (let char = 0; char < text_changed.length; char++) {
        if (text_changed[char] === '/') {
            let trecho = char > 0
                ? text_changed[char - 1] + text_changed.slice(char + 1, char + 1 + busca.length)
                : text_changed.slice(char + 1, char + 1 + busca.length);

            if (trecho.search(new RegExp(`${search_regex}${busca}`, 'gi')) !== -1) {
                indexes.push(char - countindex);
                countindex++;
            }
        }
    }

    for (let char = 0; char < text.length; char++) {
        if (indexes.indexOf(Number(char)) === -1) {
            innertext += text[char];
        } else {
            innertext += `<span style="font-weight: 600;">${text.slice(Number(char), Number(char) + Number(busca.length))}</span>`;
            char += busca.length - 1;
        }
    }
    return innertext;
}
