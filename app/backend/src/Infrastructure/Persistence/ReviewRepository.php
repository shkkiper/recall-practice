<?php

declare(strict_types=1);

namespace Recall\Infrastructure\Persistence;

use Cycle\ORM\EntityManager;
use Cycle\ORM\ORMInterface;
use Cycle\ORM\Select;
use Recall\Domain\Review;

final readonly class ReviewRepository
{
    public function __construct(private ORMInterface $orm) {}

    /** @return list<Review> */
    public function all(): array
    {
        return $this->collect((new Select($this->orm, Review::class))->orderBy('id')->fetchAll());
    }

    public function save(Review $review): void
    {
        (new EntityManager($this->orm))->persist($review)->run();
    }

    /**
     * @param iterable<mixed> $rows
     * @return list<Review>
     */
    private function collect(iterable $rows): array
    {
        $reviews = [];
        foreach ($rows as $row) {
            if ($row instanceof Review) {
                $reviews[] = $row;
            }
        }

        return $reviews;
    }
}
