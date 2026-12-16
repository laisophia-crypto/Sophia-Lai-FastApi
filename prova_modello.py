import joblib
import pandas as pd

modello = joblib.load("modello_appartamenti.joblib")
print(modello) 
print(modello.feature_names_in_) 
print(modello.coef_)
print(modello.intercept_) 

appartamento = pd.DataFrame([{
    "superficie_mq": 80,
    "distanza_centro_km": 3,
    "piano": 4
}])

print(modello.predict(appartamento))
