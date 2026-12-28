<?php
// PHP 7.4+
class Voiture {
    public string $modele;
    public string $couleur;
    public int $vitesse = 0;

    public function __construct(string $modele, string $couleur) {
        $this->modele = $modele;
        $this->couleur = $couleur;
    }

    public function accelerer(int $kmh): void {
        $this->vitesse += $kmh;
    }
}

$auto = new Voiture("Nova", "rouge");
echo $auto->modele, PHP_EOL;
$auto->accelerer(30);
echo $auto->vitesse, PHP_EOL;

$nova = new Voiture("Nova", "rouge");
$atlas = new Voiture("Atlas", "bleu");
$mira = new Voiture("Mira", "jaune");
$nova->accelerer(30);
$nova->accelerer(20);
$atlas->accelerer(20);
foreach ([$nova, $atlas, $mira] as $voiture) {
    echo "$voiture->modele ($voiture->couleur) : $voiture->vitesse km/h", PHP_EOL;
}

class Livre {
    public string $titre;
    public function __construct(string $titre) {
        $this->titre = $titre;
    }
}
$a = new Livre("Dune");
$b = new Livre("Emma");
echo $b->titre, PHP_EOL;

class Lampe {
    public string $etat = "Éteinte";
    public function allumer(): void {
        $this->etat = "Allumée";
    }
}
$a = new Lampe();
$b = new Lampe();
$a->allumer();
echo $b->etat, PHP_EOL;

class Compteur {
    public int $valeur = 0;
    public function ajouter(int $n): void {
        $this->valeur += $n;
    }
}
$a = new Compteur();
$b = new Compteur();
$a->ajouter(3);
echo $a->valeur, PHP_EOL;
