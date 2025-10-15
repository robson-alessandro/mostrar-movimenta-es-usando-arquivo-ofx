import { readFileSync } from 'fs';
import { parse as parseOFX } from 'ofx-js';

//lendo o arquivo ofx e armazenando as informações na variavel ofxstring.
const ofxstring = readFileSync('../db/fake_transactions.ofx','utf-8')

// usando o modulo ofx-js para separar as informações apenas das movimentações na variavel transactionStatement.
parseOFX(ofxstring).then(ofxData =>{
    const statementResponse = ofxData.OFX.BANKMSGSRSV1.STMTTRNRS.STMTRS;
    const transactionStatement = statementResponse.BANKTRANLIST.STMTTRN;
    return transactionStatement;

}).then(data =>{
    console.log(data);
})
