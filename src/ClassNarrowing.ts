class CompanyFounder {
    giveLongSpeechAboutCompanyPast() {
        console.log("I founded this company in 1999, and we have been growing ever since.");
    }
}

class CompanyCEO {
    giveLongSpeechAboutCompanyFuture() {
        console.log("We have a lot of exciting plans for the future, including expanding into new markets.");
    }       
}

type LongSpeechGiver = CompanyFounder | CompanyCEO;

function giveLongSpeech(speaker: LongSpeechGiver) {
    if (speaker instanceof CompanyFounder) {
        speaker.giveLongSpeechAboutCompanyPast();
    }
    if (speaker instanceof CompanyCEO) {
        speaker.giveLongSpeechAboutCompanyFuture();
    }
}   

giveLongSpeech(new CompanyFounder());
giveLongSpeech(new CompanyCEO());